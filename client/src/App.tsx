import { Switch, Route, Redirect, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { ThemeProvider } from "@/lib/theme-context";
import { AppLayout } from "@/components/AppLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Loader2 } from "lucide-react";
import NotFound from "@/pages/not-found";
import Login from "@/pages/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import CreateUser from "@/pages/admin/CreateUser";
import CreateClass from "@/pages/admin/CreateClass";
import CreateJob from "@/pages/admin/CreateJob";
import AdminUsers from "@/pages/admin/Users";
import AdminClasses from "@/pages/admin/Classes";
import AdminJobs from "@/pages/admin/Jobs";
import AdminSettings from "@/pages/admin/Settings";
import StudentDashboard from "@/pages/student/Dashboard";
import StudentClasses from "@/pages/student/Classes";
import StudentJobs from "@/pages/student/Jobs";

function AuthRedirect() {
  const { user, isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }
  
  return <Redirect to={user?.role === "admin" ? "/admin/dashboard" : "/student/dashboard"} />;
}

function Router() {
  const { isAuthenticated, isLoading } = useAuth();
  const [location] = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated && location !== "/login") {
    return <Redirect to="/login" />;
  }

  return (
    <Switch>
      <Route path="/" component={AuthRedirect} />
      <Route path="/login" component={Login} />
      
      <Route path="/admin/dashboard">
        <ProtectedRoute allowedRoles={["admin"]}>
          <AppLayout role="admin">
            <AdminDashboard />
          </AppLayout>
        </ProtectedRoute>
      </Route>
      
      <Route path="/admin/create-user">
        <ProtectedRoute allowedRoles={["admin"]}>
          <AppLayout role="admin">
            <CreateUser />
          </AppLayout>
        </ProtectedRoute>
      </Route>
      
      <Route path="/admin/create-class">
        <ProtectedRoute allowedRoles={["admin"]}>
          <AppLayout role="admin">
            <CreateClass />
          </AppLayout>
        </ProtectedRoute>
      </Route>
      
      <Route path="/admin/create-job">
        <ProtectedRoute allowedRoles={["admin"]}>
          <AppLayout role="admin">
            <CreateJob />
          </AppLayout>
        </ProtectedRoute>
      </Route>
      
      <Route path="/admin/users">
        <ProtectedRoute allowedRoles={["admin"]}>
          <AppLayout role="admin">
            <AdminUsers />
          </AppLayout>
        </ProtectedRoute>
      </Route>
      
      <Route path="/admin/classes">
        <ProtectedRoute allowedRoles={["admin"]}>
          <AppLayout role="admin">
            <AdminClasses />
          </AppLayout>
        </ProtectedRoute>
      </Route>
      
      <Route path="/admin/jobs">
        <ProtectedRoute allowedRoles={["admin"]}>
          <AppLayout role="admin">
            <AdminJobs />
          </AppLayout>
        </ProtectedRoute>
      </Route>
      
      <Route path="/admin/settings">
        <ProtectedRoute allowedRoles={["admin"]}>
          <AppLayout role="admin">
            <AdminSettings />
          </AppLayout>
        </ProtectedRoute>
      </Route>
      
      <Route path="/student/dashboard">
        <ProtectedRoute allowedRoles={["student"]}>
          <AppLayout role="student">
            <StudentDashboard />
          </AppLayout>
        </ProtectedRoute>
      </Route>
      
      <Route path="/student/classes">
        <ProtectedRoute allowedRoles={["student"]}>
          <AppLayout role="student">
            <StudentClasses />
          </AppLayout>
        </ProtectedRoute>
      </Route>
      
      <Route path="/student/jobs">
        <ProtectedRoute allowedRoles={["student"]}>
          <AppLayout role="student">
            <StudentJobs />
          </AppLayout>
        </ProtectedRoute>
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <Router />
            <Toaster />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
