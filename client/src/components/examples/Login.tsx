import Login from "@/pages/Login";
import { AuthProvider } from "@/lib/auth-context";
import { ThemeProvider } from "@/lib/theme-context";
import { Toaster } from "@/components/ui/toaster";

export default function LoginExample() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Login />
        <Toaster />
      </ThemeProvider>
    </AuthProvider>
  );
}
