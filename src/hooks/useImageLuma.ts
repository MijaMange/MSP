import { useEffect, useState } from "react";

/**
 * Mäter genomsnittlig luminans (0–1) för en bild.
 * Returnerar null vid CORS-fel eller laddningsfel.
 */
export function useImageLuma(src: string | undefined): number | null {
  const [luma, setLuma] = useState<number | null>(null);

  useEffect(() => {
    if (!src) {
      setLuma(null);
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          setLuma(null);
          return;
        }

        // Använd liten storlek för snabb beräkning
        const w = 100;
        const h = Math.floor((img.height / img.width) * w);
        canvas.width = w;
        canvas.height = h;
        
        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        let sum = 0;
        // Sampla varje pixel (r, g, b, a)
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // Relativt luminans (percieved brightness)
          const l = 0.299 * r + 0.587 * g + 0.114 * b;
          sum += l;
        }
        
        const avgLuma = sum / (w * h * 255); // normalisera till 0–1
        setLuma(avgLuma);
      } catch (err) {
        console.warn("Canvas CORS-fel vid mätning av bildljushet:", err);
        setLuma(null);
      }
    };

    img.onerror = () => {
      console.warn("Kunde inte ladda bild för luminans-mätning:", src);
      setLuma(null);
    };

    img.src = src;
  }, [src]);

  return luma;
}
