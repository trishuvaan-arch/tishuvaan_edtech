import { PageHeader } from "../PageHeader";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function PageHeaderExample() {
  return (
    <PageHeader 
      title="Dashboard" 
      subtitle="Welcome back, Admin"
      action={
        <Button className="bg-gradient-to-r from-blue-500 to-purple-600">
          <Plus className="h-4 w-4 mr-2" />
          Create New
        </Button>
      }
    />
  );
}
