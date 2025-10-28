// src/lib/applyTheme.ts
type ThemeInput = Record<string, string>;

/* ─────────────── Helper functions ─────────────── */

function hexToRgb(hex: string) {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const num = parseInt(h, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));

  if (d !== 0) {
    switch (max) {
      case r: h = ((g - b) / d) % 6; break;
      case g: h = (b - r) / d + 2; break;
      default: h = (r - g) / d + 4; break;
    }
    h *= 60;
    if (h < 0) h += 360;
  }

  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function toHslTriplet(value: string): string {
  const v = (value || "").trim().toLowerCase();

  // Redan i H S% L%
  const naked = v.match(/^(\d+)\s+(\d+)%\s+(\d+)%$/);
  if (naked) return `${naked[1]} ${naked[2]}% ${naked[3]}%`;

  // hsl()/hsla()
  const hslFunc = v.match(/^hsla?\(([^)]+)\)$/);
  if (hslFunc) {
    const parts = hslFunc[1].split(/[,\s]+/).filter(Boolean);
    const H = parseFloat(parts[0]);
    const S = parseFloat((parts[1] || "").replace("%", ""));
    const L = parseFloat((parts[2] || "").replace("%", ""));
    return `${Math.round(H)} ${Math.round(S)}% ${Math.round(L)}%`;
  }

  // #hex
  if (v.startsWith("#")) {
    const { r, g, b } = hexToRgb(v);
    const { h, s, l } = rgbToHsl(r, g, b);
    return `${h} ${s}% ${l}%`;
  }

  // rgb()/rgba()
  const rgb = v.match(/^rgba?\(([^)]+)\)$/);
  if (rgb) {
    const nums = rgb[1].split(",").map((n) => parseFloat(n.trim()));
    const [r, g, b] = nums;
    const { h, s, l } = rgbToHsl(r, g, b);
    return `${h} ${s}% ${l}%`;
  }

  return v;
}

function bestOnHsl(hslTriplet: string): string {
  const parts = hslTriplet.split(/\s+/);
  const lStr = (parts[2] || "").replace("%", "");
  const l = parseFloat(lStr);
  return l > 60 ? "0 0% 10%" : "0 0% 98%";
}

/* ─────────────── Main applyTheme ─────────────── */

export function applyTheme(theme: ThemeInput) {
  const root = document.documentElement;

  const KEYS = [
    "background", "foreground", "border", "input", "ring",
    "primary", "secondary", "muted", "accent",
    "card", "popover",
  ] as const;

  // 1️⃣ Sätt färgvariabler
  KEYS.forEach((k) => {
    const raw = theme[k];
    if (!raw) return;
    const hsl = toHslTriplet(raw);
    root.style.setProperty(`--${k}`, hsl);
  });

  // 2️⃣ Härled foregrounds
  ([
    ["primary", "primary-foreground"],
    ["secondary", "secondary-foreground"],
    ["muted", "muted-foreground"],
    ["accent", "accent-foreground"],
    ["card", "card-foreground"],
    ["popover", "popover-foreground"],
  ] as const).forEach(([base, fg]) => {
    const baseVar = getComputedStyle(root).getPropertyValue(`--${base}`).trim();
    if (!baseVar) return;
    const computedFg = bestOnHsl(baseVar);
    root.style.setProperty(`--${fg}`, computedFg);
  });

  // 3️⃣ Global foreground baserat på background (om inte satt)
  const bgVar = getComputedStyle(root).getPropertyValue(`--background`).trim();
  if (bgVar && !theme["foreground"]) {
    root.style.setProperty("--foreground", bestOnHsl(bgVar));
  }

  // 4️⃣ Radius – alltid rundade hörn (12px)
  root.style.setProperty("--radius", "12px");

  // 5️⃣ Sätt gradient-variabler baserat på primary + accent för Hero/Header
  const primaryVar = getComputedStyle(root).getPropertyValue(`--primary`).trim();
  const accentVar = getComputedStyle(root).getPropertyValue(`--accent`).trim();
  
  if (primaryVar && accentVar) {
    root.style.setProperty("--gradient-primary", `linear-gradient(135deg, hsl(${primaryVar}), hsl(${accentVar}))`);
    root.style.setProperty("--gradient-hero", `linear-gradient(to bottom right, hsl(${primaryVar} / 0.05), hsl(${accentVar} / 0.1))`);
  } else if (primaryVar) {
    // Fallback om accent saknas - använd ljusare primary
    root.style.setProperty("--gradient-primary", `linear-gradient(135deg, hsl(${primaryVar}), hsl(${primaryVar}))`);
    root.style.setProperty("--gradient-hero", `linear-gradient(to bottom right, hsl(${primaryVar} / 0.05), hsl(${primaryVar} / 0.1))`);
  }
}

export default applyTheme;
