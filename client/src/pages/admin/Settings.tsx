import { Link } from "wouter";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/lib/auth-context";
import {
  UserPlus,
  Calendar,
  Briefcase,
  LogOut,
  Moon,
  ChevronRight,
} from "lucide-react";

export default function AdminSettings() {
  const { logout, user } = useAuth();

  const quickActions = [
    { label: "Create User", path: "/admin/create-user", icon: UserPlus, color: "from-blue-500 to-purple-500" },
    { label: "Schedule Class", path: "/admin/create-class", icon: Calendar, color: "from-purple-500 to-pink-500" },
    { label: "Create Job", path: "/admin/create-job", icon: Briefcase, color: "from-teal-500 to-emerald-500" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings & More"
        subtitle="Quick actions and preferences"
      />

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4 pb-4 border-b border-border mb-4">
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
              {user?.name?.charAt(0) || "A"}
            </div>
            <div>
              <p className="font-semibold text-lg">{user?.name || "Admin"}</p>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Quick Actions</h3>
            {quickActions.map((action) => (
              <Link key={action.path} href={action.path}>
                <Card className="hover-elevate cursor-pointer">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className={`p-2.5 rounded-lg bg-gradient-to-br ${action.color}`}>
                      <action.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-medium flex-1">{action.label}</span>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-6 space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Preferences</h3>
            <Card>
              <CardContent className="p-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-lg bg-muted">
                    <Moon className="h-5 w-5" />
                  </div>
                  <span className="font-medium">Dark Mode</span>
                </div>
                <ThemeToggle />
              </CardContent>
            </Card>
          </div>

          <Button
            variant="destructive"
            className="w-full mt-6"
            onClick={logout}
            data-testid="button-logout-settings"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
