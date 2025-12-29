import { Link, useLocation } from "wouter";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { useAuth, type UserRole } from "@/lib/auth-context";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Briefcase,
  Calendar,
  LogOut,
  UserPlus,
  Plus,
} from "lucide-react";

interface NavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

const adminNavItems: NavItem[] = [
  { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Create User", path: "/admin/create-user", icon: UserPlus },
  { label: "Schedule Class", path: "/admin/create-class", icon: Calendar },
  { label: "Create Job", path: "/admin/create-job", icon: Plus },
  { label: "Users", path: "/admin/users", icon: Users },
  { label: "Classes", path: "/admin/classes", icon: BookOpen },
  { label: "Jobs", path: "/admin/jobs", icon: Briefcase },
];

const studentNavItems: NavItem[] = [
  { label: "Dashboard", path: "/student/dashboard", icon: LayoutDashboard },
  { label: "My Classes", path: "/student/classes", icon: BookOpen },
  { label: "Jobs & Notices", path: "/student/jobs", icon: Briefcase },
];

interface DesktopSidebarProps {
  role: UserRole;
}

export function DesktopSidebar({ role }: DesktopSidebarProps) {
  const [location] = useLocation();
  const { logout } = useAuth();
  const navItems = role === "admin" ? adminNavItems : studentNavItems;

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-sidebar border-r border-sidebar-border h-screen sticky top-0" data-testid="desktop-sidebar">
      <div className="p-4 border-b border-sidebar-border">
        <BrandLogo size="md" />
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start gap-3 ${
                  isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""
                }`}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-sidebar-border space-y-2">
        <div className="flex items-center justify-between px-3">
          <span className="text-sm text-muted-foreground">Theme</span>
          <ThemeToggle />
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-destructive"
          onClick={logout}
          data-testid="button-logout"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </Button>
      </div>
    </aside>
  );
}
