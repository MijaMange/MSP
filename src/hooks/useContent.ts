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
        const u = `${api}?domain=${encodeURIComponent(domain)}`;
        setUrl(u); // expose effective URL for debugging
        const res = await fetch(u, { headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as ContentResponse;
        if (!cancelled) setData(json);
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
