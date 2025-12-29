import { StatCard } from "../StatCard";
import { Users, BookOpen, Briefcase } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatCard title="Total Students" value={156} icon={Users} gradient="blue" />
      <StatCard title="Total Classes" value={24} icon={BookOpen} gradient="purple" />
      <StatCard title="Job Posts" value={12} icon={Briefcase} gradient="teal" />
    </div>
  );
}
