// src/components/TestBadge.tsx
import { useEffect, useState } from "react";

type Props = {
  api: string;
  domain: string;
  inline?: boolean; // true = vi positionerar i vår container (ingen fixed)
};

export default function TestBadge({ api, domain, inline = false }: Props) {
  const [status, setStatus] = useState<"idle" | "ok" | "error" | "loading">("idle");
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    const run = async () => {
      try {
        setStatus("loading");
        const url = `${api}${api.includes("?") ? "&" : "?"}domain=${encodeURIComponent(domain)}`;
        const res = await fetch(url, { headers: { Accept: "application/json" } });

        if (!res.ok) {
          setStatus("error");
          setMessage(`HTTP ${res.status}`);
          return;
        }

        const json = await res.json();
        const site = json?.site?.domain ?? "ok";
        setMessage(String(site));
        setStatus("ok");
      } catch (err: any) {
        setStatus("error");
        setMessage(err?.message ?? "client error");
      }
    };
    run();
  }, [api, domain]);

  const bg =
    status === "ok"
      ? "bg-emerald-600"
      : status === "loading"
      ? "bg-amber-500"
      : status === "error"
      ? "bg-red-600"
      : "bg-gray-500";

  return (
    <div
      className={`${bg} text-white text-xs px-4 py-2 rounded-full shadow-lg ${
        inline ? "" : "fixed bottom-4 right-4 z-50"
      }`}
      title={message}
    >
      {status === "loading"
        ? "Loading…"
        : status === "ok"
        ? `API OK • ${message}`
        : `API ERROR • ${message}`}
    </div>
  );
}
