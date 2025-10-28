// src/components/AdminSitePicker.tsx
import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Globe, X } from "lucide-react";
import { supabase, isSupabaseConnected } from "@/lib/supabase";

const DEFAULT_SITES = [
  "stronglink-texas.local",
  "stronglink-florida.local",
  "stronglink-california.local",
  "stronglink-newyork.local",
  "stronglink-chicago.local",
];

export default function AdminSitePicker({
  sites = DEFAULT_SITES,
  alwaysShow = true,
}: {
  sites?: string[];
  alwaysShow?: boolean;
}) {
  const navigate = useNavigate();
  const [fetchedSites, setFetchedSites] = useState<string[] | null>(null);
  const isVisible = useMemo(() => {
    if (alwaysShow) return true;
    const host = window.location.hostname;
    return (
      host.includes("lovable.dev") ||
      host.includes("localhost") ||
      host.includes("vercel.app")
    );
  }, [alwaysShow]);

  if (!isVisible) return null;

  const current =
    new URLSearchParams(window.location.search).get("domain") ||
    window.location.hostname ||
    sites[0];

  const [open, setOpen] = useState(false);

  // Hämta domäner från databasen (fallback till prop/default)
  useEffect(() => {
    const load = async () => {
      if (!isSupabaseConnected || !supabase) return;
      try {
        // Försök tabell 'sites' först
        let { data, error } = await supabase.from("sites").select("domain").order("domain");
        if (error) throw error;
        let list = (data as any[] | null)?.map((r: any) => String(r.domain)).filter(Boolean) || [];

        // Om tom lista, försök 'tenants'
        if (!list.length) {
          const res2 = await supabase.from("tenants").select("domain").order("domain");
          if (!res2.error) {
            list = (res2.data as any[] | null)?.map((r: any) => String(r.domain)).filter(Boolean) || [];
          }
        }

        if (list.length) {
          // Slå ihop med ev. prop-sajter och deduplicera
          const merged = Array.from(new Set([...(sites || []), ...list])).sort();
          setFetchedSites(merged);
        }
      } catch (e) {
        console.warn("AdminSitePicker: kunde inte ladda domäner från DB, använder fallback.", e);
      }
    };
    load();
  }, [sites]);

  const options = fetchedSites ?? sites;

  const onChange = (next: string) => {
    navigate(`/?domain=${encodeURIComponent(next.trim())}`);
    setOpen(false);
  };

  return (
    // 🔥 Fast nere till höger, precis ovanför API-badgen (bottom-4)
    // ThemeSwitcher bör ligga på bottom-[132px], så denna hamnar under den.
    <div className="fixed right-4 bottom-[72px] z-[60]">
      {open && (
        <div className="mb-3 w-[340px] rounded-2xl border border-border/50 bg-background/95 backdrop-blur p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm font-semibold text-muted-foreground">
              Switch site (domain)
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-md p-1 hover:bg-muted/60"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          <div className="mb-3 text-xs text-muted-foreground">
            You’re editing:{" "}
            <span className="rounded-full bg-muted px-2 py-1 font-medium text-foreground">
              {current}
            </span>
          </div>

          <div className="max-h-56 overflow-auto pr-1 space-y-2 mb-3">
            {options.map((d) => (
              <button
                key={d}
                onClick={() => onChange(d)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                  d === current
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/40 hover:bg-muted"
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Custom domain
          </label>
          <input
            defaultValue={current}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            onKeyDown={(e) => {
              if (e.key === "Enter")
                onChange((e.target as HTMLInputElement).value);
            }}
            placeholder="type a domain and press Enter"
            aria-label="Custom domain"
          />
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Switch site"
        className="flex items-center gap-2 rounded-2xl bg-foreground/90 text-background shadow-xl hover:scale-[1.02] transition px-5 h-12"
      >
        <Globe size={18} className="opacity-90" />
        <span className="text-sm font-semibold">Switch site</span>
      </button>
    </div>
  );
}
