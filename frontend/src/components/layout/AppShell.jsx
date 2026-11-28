import { TopHeader } from "@/components/layout/TopHeader";
import { BottomNav } from "@/components/layout/BottomNav";
import { SidebarNav } from "@/components/layout/SidebarNav";

/**
 * Responsive application shell combining SidebarNav (desktop), TopHeader, centered main canvas, and BottomNav (mobile/tablet).
 */
export function AppShell({ screenTitle, children }) {
  return (
    <div className="min-h-screen w-full relative">
      <SidebarNav />
      <TopHeader screenTitle={screenTitle} />
      <main className="flex flex-col relative w-full lg:pl-64 pt-20 pb-24 lg:pb-10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sr-only">{screenTitle}</div>
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
