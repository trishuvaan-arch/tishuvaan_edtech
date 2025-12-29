import { type ReactNode } from "react";
import { DesktopSidebar } from "./DesktopSidebar";
import { MobileHeader } from "./MobileHeader";
import { MobileBottomNav } from "./MobileBottomNav";
import { type UserRole } from "@/lib/auth-context";

interface AppLayoutProps {
  children: ReactNode;
  role: UserRole;
}

export function AppLayout({ children, role }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex">
      <DesktopSidebar role={role} />
      
      <div className="flex-1 flex flex-col min-h-screen lg:min-h-0">
        <MobileHeader />
        
        <main className="flex-1 p-4 lg:p-6 pb-20 lg:pb-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
        
        <MobileBottomNav role={role} />
      </div>
    </div>
  );
}
