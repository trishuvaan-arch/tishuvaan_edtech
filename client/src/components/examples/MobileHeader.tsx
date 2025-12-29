import { MobileHeader } from "../MobileHeader";
import { AuthProvider } from "@/lib/auth-context";
import { ThemeProvider } from "@/lib/theme-context";

export default function MobileHeaderExample() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <MobileHeader />
      </ThemeProvider>
    </AuthProvider>
  );
}
