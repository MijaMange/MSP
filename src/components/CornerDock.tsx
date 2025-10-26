import AdminSitePicker from "@/components/AdminSitePicker";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import TestBadge from "@/components/TestBadge";

type CornerDockProps = {
  api: string;
  domain: string;
};

export default function CornerDock({ api, domain }: CornerDockProps) {
  // Fast dock, vertikal stapel, konsekvent spacing
  return (
    <div className="fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-3">
      {/* Varje child är "relative" och sköter sin egen panel inuti sig */}
      <div className="relative">
        <AdminSitePicker dock alwaysShow />
      </div>
      <div className="relative">
        <ThemeSwitcher dock />
      </div>
      <div className="relative">
        <TestBadge api={api} domain={domain} dock />
      </div>
    </div>
  );
}
