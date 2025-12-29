import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { JobCard } from "@/components/JobCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { Plus, Search, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Job } from "@shared/schema";

export default function AdminJobs() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: jobs = [], isLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
  });

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.description && job.description.toLowerCase().includes(searchQuery.toLowerCase()))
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
        title="Jobs & Notices"
        subtitle="Manage all job postings and notices"
        action={
          <Link href="/admin/create-job">
            <Button className="bg-gradient-to-r from-teal-500 to-emerald-500">
              <Plus className="h-4 w-4 mr-2" />
              Create Job
            </Button>
          </Link>
        }
      />

      <div className="relative max-w-md">
        <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search jobs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
          data-testid="input-search-jobs"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredJobs.map((job) => (
          <JobCard 
            key={job.id} 
            id={job.id}
            title={job.title}
            description={job.description || ""}
            company={job.company}
            location={job.location}
            type={job.type}
            salary={job.salary || undefined}
            isNotice={job.isNotice || false}
            createdAt={job.createdAt instanceof Date ? job.createdAt.toISOString() : String(job.createdAt)}
          />
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          {searchQuery ? "No jobs found matching your search." : "No jobs posted yet."}
        </div>
      )}
    </div>
  );
}
