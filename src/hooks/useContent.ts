import { useEffect, useState } from "react";

type ContentResponse = {
  site: { id: string; domain: string };
  content: Record<string, Record<string, any>>;
};

export function useContent(api: string, domain: string) {
  const [data, setData] = useState<ContentResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
    try {
      setLoading(true);
      setError(null);
      const u = `${api}?domain=${encodeURIComponent(domain)}`;
      setUrl(u); // expose effective URL for debugging
      const res = await fetch(u, { headers: { Accept: "application/json" } });

      if (res.ok) {
        const json = (await res.json()) as ContentResponse;
        if (!cancelled) setData(json);
      } else {
        const status = res.status;
        if (status === 404) {
          // Fallback: försök ladda standard-siten
          const fallbackDomain = "secure-default.local";
          const uf = `${api}?domain=${encodeURIComponent(fallbackDomain)}`;
          const resFallback = await fetch(uf, { headers: { Accept: "application/json" } });
          if (resFallback.ok) {
            const jsonFallback = (await resFallback.json()) as ContentResponse;
            if (!cancelled) {
              setData(jsonFallback);
              // Visa tydlig info att vi laddade fallback
              setError("Site not found for this domain. Loaded default site.");
            }
          } else {
            throw new Error(`HTTP ${status} (fallback failed ${resFallback.status})`);
          }
        } else {
          throw new Error(`HTTP ${status}`);
        }
      }
    } catch (e: any) {
      if (!cancelled) setError(e?.message ?? "unknown error");
    } finally {
      if (!cancelled) setLoading(false);
    }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [api, domain]);

  return { data, loading, error, url };
}
