// src/components/ThemeSwitcher.tsx
import { useEffect, useMemo, useState } from "react";
import { Paintbrush } from "lucide-react";
import applyTheme from "@/lib/applyTheme"; // keep as default import

type ThemeDef = Record<string, string>;
type ThemeMap = Record<string, { label: string; data: ThemeDef }>;

const THEMES: ThemeMap = {
  // Brand-inspired
  microsoft: {
    label: "Microsoft (light)",
    data: {
      background: "#f5f6f8",
      border: "#e5e7eb",
      input: "#e5e7eb",
      ring: "#94a3b8",
      primary: "#0078d4",
      secondary: "#f1f3f6",
      muted: "#eef1f5",
      accent: "#106ebe",
      card: "#ffffff",
      popover: "#ffffff",
      radius: "16px",
    },
  },
  spotify: {
    label: "Spotify (dark)",
    data: {
      background: "#0b0f0d",
      border: "#1f2a24",
      input: "#1f2a24",
      ring: "#22c55e",
      primary: "#1db954",
      secondary: "#101513",
      muted: "#0f1511",
      accent: "#22c55e",
      card: "#0c120f",
      popover: "#0c120f",
      radius: "16px",
    },
  },
  github: {
    label: "GitHub (dark)",
    data: {
      background: "#0d1117",
      border: "#30363d",
      input: "#30363d",
      ring: "#2f81f7",
      primary: "#2f81f7",
      secondary: "#161b22",
      muted: "#0f1318",
      accent: "#2ea043",
      card: "#0d1117",
      popover: "#0d1117",
      radius: "16px",
    },
  },
  appleLight: {
    label: "Apple (light)",
    data: {
      background: "#f6f7f9",
      border: "#e5e7eb",
      input: "#e5e7eb",
      ring: "#94a3b8",
      primary: "#0a84ff",
      secondary: "#eef0f2",
      muted: "#f1f3f5",
      accent: "#0077ff",
      card: "#ffffff",
      popover: "#ffffff",
      radius: "16px",
    },
  },

  // Your presets
  graphite: {
    label: "Graphite (dark)",
    data: {
      background: "#0f1216",
      border: "#1f2937",
      input: "#1f2937",
      ring: "#93c5fd",
      primary: "#3b82f6",
      secondary: "#111827",
      muted: "#0f141a",
      accent: "#2563eb",
      card: "#0f1216",
      popover: "#0f1216",
      radius: "16px",
    },
  },
  azure: {
    label: "Azure (dark)",
    data: {
      background: "#0b1220",
      border: "#14213a",
      input: "#14213a",
      ring: "#60a5fa",
      primary: "#1d4ed8",
      secondary: "#0f172a",
      muted: "#0e1726",
      accent: "#3b82f6",
      card: "#0b1220",
      popover: "#0b1220",
      radius: "16px",
    },
  },
  onyx: {
    label: "Onyx (dark)",
    data: {
      background: "#0b0f13",
      border: "#1a222b",
      input: "#1a222b",
      ring: "#38bdf8",
      primary: "#0ea5e9",
      secondary: "#0e151b",
      muted: "#0c1116",
      accent: "#06b6d4",
      card: "#0b0f13",
      popover: "#0b0f13",
      radius: "16px",
    },
  },
  emerald: {
    label: "Emerald (dark)",
    data: {
      background: "#0b1411",
      border: "#16352b",
      input: "#16352b",
      ring: "#34d399",
      primary: "#10b981",
      secondary: "#0d1f1a",
      muted: "#0b1612",
      accent: "#34d399",
      card: "#0b1411",
      popover: "#0b1411",
      radius: "16px",
    },
  },
  light: {
    label: "Light",
    data: {
      background: "#ffffff",
      border: "#e5e7eb",
      input: "#e5e7eb",
      ring: "#94a3b8",
      primary: "#2563eb",
      secondary: "#f3f4f6",
      muted: "#f3f4f6",
      accent: "#3b82f6",
      card: "#ffffff",
      popover: "#ffffff",
      radius: "16px",
    },
  },
};

function loadOverride(): { label: string; data: ThemeDef } | null {
  try {
    const raw = localStorage.getItem("themeOverride");
    if (!raw) return null;
    const data = JSON.parse(raw);
    return { label: "Custom (local override)", data };
  } catch {
    return null;
  }
}

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<{ key?: string; label: string }>(() => {
    const ov = loadOverride();
    if (ov) return { label: "Custom" };
    return { key: "graphite", label: THEMES.graphite.label };
  });

  // Apply on mount: local override if exists, else Graphite
  useEffect(() => {
    const ov = loadOverride();
    applyTheme(ov ? ov.data : THEMES.graphite.data);
  }, []);

  const list = useMemo(
    () => Object.entries(THEMES).map(([key, t]) => ({ key, ...t })),
    []
  );

  const choose = (key: string) => {
    const t = THEMES[key];
    if (!t) return;
    applyTheme(t.data);
    localStorage.setItem("themeOverride", JSON.stringify(t.data));
    setCurrent({ key, label: t.label });
    setOpen(false);
  };

  const clearOverride = () => {
    localStorage.removeItem("themeOverride");
    // Let your Index.tsx effect re-apply the DB theme:
    window.location.reload();
  };

  return (
    <div className="fixed right-4 bottom-[132px] z-[60]">
      {open && (
        <div className="mb-3 w-[360px] rounded-2xl border border-border/50 bg-background/95 backdrop-blur p-4 shadow-2xl">
          <div className="mb-3 text-sm font-semibold">
            Theme · {current.label ?? "Default"}
          </div>

          <div className="space-y-2 max-h-72 overflow-auto pr-1">
            {list.map((t) => (
              <button
                key={t.key}
                onClick={() => choose(t.key)}
                className={`w-full rounded-xl px-4 py-3 text-left transition ${
                  current.key === t.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/40 hover:bg-muted"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-3 border-t border-border/50 pt-3">
            <button
              onClick={clearOverride}
              className="w-full rounded-xl bg-muted/40 hover:bg-muted px-4 py-3 text-left transition"
            >
              Use API/Default theme
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-foreground/90 text-background shadow-xl hover:scale-[1.02] transition px-4 h-11"
        aria-label="Theme"
        title="Theme"
      >
        <Paintbrush size={18} className="opacity-90" />
        <span className="text-sm font-semibold">
          Theme · {current.label ?? "Default"}
        </span>
      </button>
    </div>
  );
}
