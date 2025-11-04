// src/integrations/supabase/promos.ts
import { supabase } from "./client";

export type PromoRow = {
  id: string;
  site_id: string;
  kind: string;
  slug: string;
  weight: number | null;
  active: boolean | null;
  data: Record<string, any> | null;
};

// Normalisera domän: ta bort protokoll, www, port/slug och lowercase
export function normalizeDomain(input: string): string {
  if (!input) return "";
  const s = String(input).trim().toLowerCase();
  return s
    .replace(/^\s*https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/[:/].*$/, "");
}

export async function loadPromos(domain: string, slug: string) {
  const p_domain = normalizeDomain(domain || window.location.hostname || "");
  const p_slug = (slug || "home").trim().toLowerCase();

  if (!supabase) {
    console.warn("Supabase client not initialized – returning empty promos");
    return [] as PromoRow[];
  }

  const { data, error } = await (supabase as any).rpc(
    "api_promos_by_domain",
    { p_domain, p_slug }
  );

  if (error) {
    console.error("API error calling api_promos_by_domain", {
      p_domain,
      p_slug,
      code: (error as any).code,
      message: error.message,
      details: (error as any).details,
      hint: (error as any).hint,
    });
    throw error;
  }

  return (data as unknown as PromoRow[]) ?? [];
}
