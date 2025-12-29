import { Link, useLocation } from "wouter";
import { type UserRole } from "@/lib/auth-context";
import {
  LayoutDashboard,
  BookOpen,
  Briefcase,
  Users,
  Settings,
} from "lucide-react";

interface NavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

const adminNavItems: NavItem[] = [
  { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Users", path: "/admin/users", icon: Users },
  { label: "Classes", path: "/admin/classes", icon: BookOpen },
  { label: "Jobs", path: "/admin/jobs", icon: Briefcase },
  { label: "More", path: "/admin/settings", icon: Settings },
];

const studentNavItems: NavItem[] = [
  { label: "Dashboard", path: "/student/dashboard", icon: LayoutDashboard },
  { label: "Classes", path: "/student/classes", icon: BookOpen },
  { label: "Jobs", path: "/student/jobs", icon: Briefcase },
];

interface MobileBottomNavProps {
  role: UserRole;
}

export function MobileBottomNav({ role }: MobileBottomNavProps) {
  const [location] = useLocation();
  const navItems = role === "admin" ? adminNavItems : studentNavItems;

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border h-16 flex items-center justify-around px-2 z-50" data-testid="mobile-bottom-nav">
      {navItems.map((item) => {
        const isActive = location.startsWith(item.path);
        return (
          <Link key={item.path} href={item.path}>
            <button
              className={`flex flex-col items-center justify-center gap-1 p-2 min-w-[60px] rounded-lg transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
              data-testid={`mobile-nav-${item.label.toLowerCase()}`}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
              {isActive && (
                <div className="absolute bottom-1 w-1 h-1 rounded-full bg-primary" />
              )}
            </button>
          </Link>
        );
      })}
    </nav>
  );
}
