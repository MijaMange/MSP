// src/components/FloatingTools.tsx
import ThemeSwitcher from "@/components/ThemeSwitcher";
import AdminSitePicker from "@/components/AdminSitePicker";
import TestBadge from "@/components/TestBadge";

export default function FloatingTools({ api, domain }: { api: string; domain: string }) {
  return (
    <div className="fixed bottom-6 right-6 z-[70] flex flex-col items-end gap-3">
      {/* Överst: Theme */}
      <ThemeSwitcher />

      {/* Mitten: Switch site */}
      <AdminSitePicker
        sites={[
          "stronglink-texas.local",
          "stronglink-florida.local",
          "stronglink-california.local",
          "stronglink-newyork.local",
          "stronglink-chicago.local",
          "stronglink-seattle.local",
          "stronglink-denver.local",
          "stronglink-boston.local",
          "stronglink-atlanta.local",
          "stronglink-phoenix.local",
        ]}
      />

      {/* Nederst: API-badge (inline – inga fixed-positioner i komponenten) */}
      <TestBadge api={api} domain={domain} inline />
    </div>
  );
}
