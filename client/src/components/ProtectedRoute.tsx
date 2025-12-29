import { type ReactNode } from "react";
import { Redirect } from "wouter";
import { useAuth, type UserRole } from "@/lib/auth-context";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    const redirectPath = user.role === "admin" ? "/admin/dashboard" : "/student/dashboard";
    return <Redirect to={redirectPath} />;
  }

  return <>{children}</>;
}
