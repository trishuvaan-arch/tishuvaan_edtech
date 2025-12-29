import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { ClassCard } from "@/components/ClassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { Plus, Search, Loader2 } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Class } from "@shared/schema";

export default function AdminClasses() {
  const [searchQuery, setSearchQuery] = useState("");

  const { toast } = useToast();

  const { data: classes = [], isLoading } = useQuery<Class[]>({
    queryKey: ["/api/classes"],
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/classes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/classes"] });
      toast({
        title: "Class Deleted",
        description: "The scheduled class has been removed successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete class",
        variant: "destructive",
      });
    },
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this class?")) {
      deleteMutation.mutate(id);
    }
  };

  const filteredClasses = classes.filter(
    (cls) =>
      cls.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (cls.course && cls.course.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Classes"
        subtitle="View and manage all scheduled classes"
        action={
          <Link href="/admin/create-class">
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600">
              <Plus className="h-4 w-4 mr-2" />
              Schedule Class
            </Button>
          </Link>
        }
      />

      <div className="relative max-w-md">
        <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search classes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
          data-testid="input-search-classes"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredClasses.map((cls) => (
          <ClassCard
            key={cls.id}
            id={cls.id}
            title={cls.title}
            course={cls.course || "General"}
            startTime={cls.date instanceof Date ? cls.date.toISOString() : String(cls.date)}
            endTime={cls.date instanceof Date ? cls.date.toISOString() : String(cls.date)}
            meetLink={cls.meetLink || undefined}
            instructor={cls.instructor}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {filteredClasses.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          {searchQuery ? "No classes found matching your search." : "No classes scheduled yet."}
        </div>
      )}
    </div>
  );
}
