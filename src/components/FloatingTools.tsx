// src/components/FloatingTools.tsx
import ThemeSwitcher from "@/components/ThemeSwitcher";
import AdminSitePicker from "@/components/AdminSitePicker";
import { shouldShowDevTools } from "@/lib/domain";

export default function FloatingTools({ api, domain }: { api: string; domain: string }) {
  const showDevTools = shouldShowDevTools();
  
  return (
    <div className="fixed bottom-6 right-6 z-[70] flex flex-col items-end gap-3">
      {/* Theme switcher - always visible */}
      <ThemeSwitcher />

      {/* Dev tools - only in development */}
      {showDevTools && <AdminSitePicker />}
    </div>
  );
}
