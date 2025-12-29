import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { ClassCard } from "@/components/ClassCard";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Class } from "@shared/schema";

export default function StudentClasses() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: classes = [], isLoading } = useQuery<Class[]>({
    queryKey: ["/api/classes"],
  });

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
        title="My Classes"
        subtitle="View all your upcoming class sessions"
      />

      <div className="relative max-w-md">
        <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search classes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
          data-testid="input-search-student-classes"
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
            meetLink={cls.meetLink || undefined}
            instructor={cls.instructor}
            isUpcoming 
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
