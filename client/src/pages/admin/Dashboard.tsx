import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { ClassCard } from "@/components/ClassCard";
import { JobCard } from "@/components/JobCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { Link } from "wouter";
import { Users, BookOpen, Briefcase, Plus, ArrowRight, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { User, Class, Job } from "@shared/schema";

type UserWithoutPassword = Omit<User, "password">;

export default function AdminDashboard() {
  const { user } = useAuth();

  const { data: users = [] } = useQuery<UserWithoutPassword[]>({
    queryKey: ["/api/users"],
  });

  const { data: classes = [], isLoading: classesLoading } = useQuery<Class[]>({
    queryKey: ["/api/classes"],
  });

  const { data: jobs = [], isLoading: jobsLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
  });

  const stats = {
    totalStudents: users.filter(u => u.role === "student").length,
    totalClasses: classes.length,
    totalJobs: jobs.length,
  };

  const upcomingClasses = classes.slice(0, 2);
  const recentJobs = jobs.slice(0, 2);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome back, ${user?.name || "Admin"}`}
        action={
          <Link href="/admin/create-user">
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600">
              <Plus className="h-4 w-4 mr-2" />
              Create User
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total Students" value={stats.totalStudents} icon={Users} gradient="blue" />
        <StatCard title="Total Classes" value={stats.totalClasses} icon={BookOpen} gradient="purple" />
        <StatCard title="Job Posts" value={stats.totalJobs} icon={Briefcase} gradient="teal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-4">
            <CardTitle className="text-lg">Upcoming Classes</CardTitle>
            <Link href="/admin/classes">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {classesLoading ? (
              <div className="flex justify-center py-4">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : upcomingClasses.length > 0 ? (
              upcomingClasses.map((cls) => (
                <ClassCard 
                  key={cls.id} 
                  id={cls.id}
                  title={cls.title}
                  course={cls.course || "General"}
                  startTime={cls.date instanceof Date ? cls.date.toISOString() : String(cls.date)}
                  meetLink={cls.meetLink || undefined}
                  instructor={cls.instructor}
                />
              ))
            ) : (
              <p className="text-center py-4 text-muted-foreground text-sm">No upcoming classes</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-4">
            <CardTitle className="text-lg">Recent Job Posts</CardTitle>
            <Link href="/admin/jobs">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {jobsLoading ? (
              <div className="flex justify-center py-4">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : recentJobs.length > 0 ? (
              recentJobs.map((job) => (
                <JobCard 
                  key={job.id} 
                  id={job.id}
                  title={job.title}
                  description={job.description || ""}
                  company={job.company}
                  location={job.location}
                  type={job.type}
                  isNotice={job.isNotice || false}
                  createdAt={job.createdAt instanceof Date ? job.createdAt.toISOString() : String(job.createdAt)}
                />
              ))
            ) : (
              <p className="text-center py-4 text-muted-foreground text-sm">No job posts yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
