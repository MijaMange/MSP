import AdminSitePicker from "@/components/AdminSitePicker";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import TestBadge from "@/components/TestBadge";
import { shouldShowDevTools } from "@/lib/domain";

type CornerDockProps = {
  api: string;
  domain: string;
};

export default function CornerDock({ api, domain }: CornerDockProps) {
  // Temporarily disabled for production preview
  const showDevTools = false; // shouldShowDevTools();
  
  return (
    <div className="fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-3">
      {/* Temporarily disabled for clean production preview
      {showDevTools && (
        <>
          <div className="relative">
            <AdminSitePicker alwaysShow />
          </div>
          <div className="relative">
            <TestBadge api={api} domain={domain} inline />
          </div>
        </>
      )}
      <div className="relative">
        <ThemeSwitcher />
      </div>
      */}
    </div>
  );
}
