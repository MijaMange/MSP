// scripts/export-content.mjs
// Körs vid build. Hämtar allt innehåll per domän från Supabase och
// skriver statiska JSON-filer till /public/content/<domain>/...

import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';

// --- Env & “skip in preview” guard ------------------------------------------
const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY  = process.env.SUPABASE_SERVICE_ROLE_KEY; // SERVER-ONLY!

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.warn(
    '⚠️  Skipping export-content.mjs: missing SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY (expected in preview/local without server env).'
  );
  process.exit(0); // OBS: lyckad exit, så build fortsätter
}
// ----------------------------------------------------------------------------

const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

const outBase = path.join(process.cwd(), 'public', 'content');
const GLOBAL = new Set(['header', 'footer', 'settings', 'theme']);

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}
function writeJson(p, data) {
  fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf8');
}

async function run() {
  ensureDir(outBase);

  // 1) Hämta alla sajter (domäner)
  const { data: sites, error: sErr } = await supabase
    .from('sites')
    .select('id, domain');
  if (sErr) throw sErr;

  for (const site of sites ?? []) {
    const base = path.join(outBase, site.domain);
    ensureDir(base);
    ensureDir(path.join(base, 'pages'));

    // 2) Hämta entries för siten
    const { data: entries, error: eErr } = await supabase
      .from('entries')
      .select('id, kind, slug, data')
      .eq('site_id', site.id);
    if (eErr) throw eErr;

    // 3) Forma content-struktur
    const content = { pages: {}, header: null, footer: null, settings: null, theme: null };

    for (const e of entries ?? []) {
      if (GLOBAL.has(e.kind)) {
        if (e.kind === 'header')   content.header   = e.data;
        if (e.kind === 'footer')   content.footer   = e.data;
        if (e.kind === 'settings') content.settings = e.data;
        if (e.kind === 'theme')    content.theme    = e.data;
      } else {
        const slug = e.slug || 'home';
        content.pages[slug] ??= [];
        content.pages[slug].push({ id: e.id, kind: e.kind, data: e.data });
      }
    }

    // 4) Skriv filer per domän
    writeJson(path.join(base, 'site.json'), { id: site.id, domain: site.domain });
    for (const [slug, blocks] of Object.entries(content.pages)) {
      writeJson(path.join(base, 'pages', `${slug}.json`), { blocks });
    }
    writeJson(path.join(base, 'globals.json'), {
      header: content.header,
      footer: content.footer,
      settings: content.settings,
      theme: content.theme,
    });

    console.log('✅ Exported:', site.domain);
  }

  console.log('🎉 Done export.');
}

run().catch((e) => {
  console.error('❌ Export failed:', e);
  process.exit(1);
});
