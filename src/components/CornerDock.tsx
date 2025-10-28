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
      <div className="relative">
        <AdminSitePicker alwaysShow />
      </div>
      <div className="relative">
        <ThemeSwitcher />
      </div>
      <div className="relative">
        <TestBadge api={api} domain={domain} inline />
      </div>
    </div>
  );
}
