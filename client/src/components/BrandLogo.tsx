import { GraduationCap } from "lucide-react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
}

export function BrandLogo({ size = "md", showIcon = true }: BrandLogoProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  const iconSizes = {
    sm: "h-5 w-5",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  };

  return (
    <div className="flex items-center gap-2" data-testid="brand-logo">
      {showIcon && (
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-1.5 rounded-lg">
          <GraduationCap className={`${iconSizes[size]} text-white`} />
        </div>
      )}
      <span className={`font-bold ${sizeClasses[size]} bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent`}>
        Trishuvaan EdTech
      </span>
    </div>
  );
}
