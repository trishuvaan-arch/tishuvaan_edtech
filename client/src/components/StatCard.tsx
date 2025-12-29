import { Card } from "@/components/ui/card";
import { type LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  gradient: "blue" | "purple" | "teal" | "orange";
}

const gradients = {
  blue: "from-blue-500 to-blue-600",
  purple: "from-purple-500 to-purple-600",
  teal: "from-teal-500 to-emerald-500",
  orange: "from-orange-500 to-amber-500",
};

export function StatCard({ title, value, icon: Icon, gradient }: StatCardProps) {
  return (
    <Card className={`p-6 bg-gradient-to-br ${gradients[gradient]} text-white`} data-testid={`stat-card-${title.toLowerCase().replace(/\s/g, "-")}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-white/80 text-sm font-medium">{title}</p>
          <p className="text-4xl font-bold mt-2">{value}</p>
        </div>
        <div className="bg-white/20 p-3 rounded-xl">
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  );
}
