// src/components/PartnerLogo.tsx
import React, { useEffect, useMemo, useState } from "react";

/**
 * Avläser CSS-variabeln --background (format: "H S% L%")
 * och returnerar lightness som 0..100 (eller null om ej parsebar).
 */
function readBackgroundLightness(): number | null {
  if (typeof window === "undefined") return null;
  const cs = getComputedStyle(document.documentElement);
  // Tailwind/Shadcn brukar sätta hsl som "222 15% 8%"
  const raw = cs.getPropertyValue("--background").trim(); // ex: "222 15% 8%"
  if (!raw) return null;

  // Vi letar efter sista värdet (L%)
  const parts = raw.split(/\s+/); // ["222","15%","8%"]
  const l = parts[2]?.replace("%", "");
  const lightness = l ? Number(l) : NaN;
  return Number.isFinite(lightness) ? lightness : null;
}

/** En enkel heuristik: < 45% = mörkt tema */
function isDarkFromCSSVar(): boolean {
  const L = readBackgroundLightness();
  return L !== null ? L < 45 : false;
}

type Props = {
  name: string;
  src: string;
  className?: string;
};

export default function PartnerLogo({ name, src, className }: Props) {
  const [isDark, setIsDark] = useState<boolean>(isDarkFromCSSVar());

  // Uppdatera när temat byts (applyTheme skriver inline-style på <html>)
  useEffect(() => {
    const el = document.documentElement;
    const obs = new MutationObserver(() => setIsDark(isDarkFromCSSVar()));
    obs.observe(el, { attributes: true, attributeFilter: ["style"] });

    // Fallback: lyssna även på resize (kan påverka OS-mode & prefers-color-scheme)
    const onResize = () => setIsDark(isDarkFromCSSVar());
    window.addEventListener("resize", onResize);

    return () => {
      obs.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Container och filter-klasser per tema
  const containerClasses = useMemo(() => {
    if (isDark) {
      // MÖRKT TEMA → transparent, ingen border
      return "px-8 py-4 transition-all duration-300 hover:scale-105";
    }
    return "transition-all duration-300 hover:scale-105";
  }, [isDark]);

  const filterClasses = useMemo(() => {
    if (isDark) {
      // MÖRKT TEMA → gråskala + inverterad för ljus monokrom look
      return "opacity-80 hover:opacity-100 transition-all duration-300 [filter:grayscale(1)_invert(1)_brightness(1)]";
    }
    // LJUS TEMA → gråskala + lätt blå tint för enhetlig look
    return "opacity-75 hover:opacity-100 transition-all duration-300 [filter:grayscale(1)_sepia(0.15)_hue-rotate(180deg)_saturate(1.5)_brightness(0.85)]";
  }, [isDark]);

  return (
    <div className={`inline-flex items-center justify-center ${containerClasses}`}>
      <img
        src={src}
        alt={name}
        loading="lazy"
        height={36}
        className={[
          "h-8 md:h-9",
          filterClasses,
          className || "",
        ].join(" ")}
      />
    </div>
  );
}
