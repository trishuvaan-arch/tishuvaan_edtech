import { DesktopSidebar } from "../DesktopSidebar";
import { AuthProvider } from "@/lib/auth-context";
import { ThemeProvider } from "@/lib/theme-context";

export default function DesktopSidebarExample() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <div className="h-[600px]">
          <DesktopSidebar role="admin" />
        </div>
      </ThemeProvider>
    </AuthProvider>
  );
}
