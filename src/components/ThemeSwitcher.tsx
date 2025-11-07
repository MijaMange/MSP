// src/components/ThemeSwitcher.tsx
import { useEffect, useMemo, useState } from "react";
import { Paintbrush } from "lucide-react";
import applyTheme from "@/lib/applyTheme"; // keep as default import

type ThemeDef = Record<string, string>;
type ThemeMap = Record<string, { label: string; data: ThemeDef }>;

const THEMES: ThemeMap = {
  light: {
    label: "Light",
    data: {
      background: "#ffffff",
      foreground: "#0f172a",
      border: "#e2e8f0",
      input: "#e2e8f0",
      ring: "#3b82f6",
      primary: "#3b82f6",
      secondary: "#f1f5f9",
      muted: "#f8fafc",
      accent: "#0ea5e9",
      card: "#ffffff",
      popover: "#ffffff",
      radius: "12px",
    },
  },
  dark: {
    label: "Dark",
    data: {
      background: "#0a0a0a",
      foreground: "#e5e5e5",
      border: "#1a1a1a",
      input: "#1a1a1a",
      ring: "#3b82f6",
      primary: "#3b82f6",
      secondary: "#1a1a1a",
      muted: "#0f0f0f",
      accent: "#0ea5e9",
      card: "#0f0f0f",
      popover: "#0f0f0f",
      radius: "12px",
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
    if (ov) {
      // Check if it's a known theme
      const matched = Object.entries(THEMES).find(([_, t]) => 
        JSON.stringify(t.data) === JSON.stringify(ov.data)
      );
      if (matched) {
        return { key: matched[0], label: matched[1].label };
      }
      return { label: "Custom" };
    }
    // Check for saved theme preference
    const savedTheme = localStorage.getItem("themePreference");
    if (savedTheme && THEMES[savedTheme]) {
      return { key: savedTheme, label: THEMES[savedTheme].label };
    }
    return { key: "light", label: THEMES.light.label };
  });

  // Apply on mount: local override if exists, else saved preference, else light theme
  useEffect(() => {
    const ov = loadOverride();
    if (ov) {
      applyTheme(ov.data);
    } else {
      const savedTheme = localStorage.getItem("themePreference");
      if (savedTheme && THEMES[savedTheme]) {
        applyTheme(THEMES[savedTheme].data);
      } else {
        applyTheme(THEMES.light.data);
      }
    }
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
    localStorage.setItem("themePreference", key); // Save theme preference
    setCurrent({ key, label: t.label });
    setOpen(false);
  };

  const clearOverride = () => {
    localStorage.removeItem("themeOverride");
    localStorage.removeItem("themePreference"); // Clear preference too
    applyTheme(THEMES.light.data);
    setCurrent({ key: "light", label: THEMES.light.label });
    setOpen(false);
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
              Reset to default (Light)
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
