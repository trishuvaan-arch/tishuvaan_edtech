import { PageHeader } from "@/components/PageHeader";
import { ClassCard } from "@/components/ClassCard";
import { JobCard } from "@/components/JobCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { Link } from "wouter";
import { Clock, ArrowRight, BookOpen, Briefcase, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Class, Job } from "@shared/schema";

export default function StudentDashboard() {
  const { user } = useAuth();

  const { data: classes = [], isLoading: classesLoading } = useQuery<Class[]>({
    queryKey: ["/api/classes"],
  });

  const { data: jobs = [], isLoading: jobsLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
  });

  const sortedClasses = [...classes].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateA.getTime() - dateB.getTime();
  });

  const upcomingClasses = sortedClasses.filter(cls => new Date(cls.date) > new Date());
  const nextClass = upcomingClasses[0];
  const otherUpcomingClasses = upcomingClasses.slice(1, 3);

  const recentJobs = jobs.slice(0, 2);

  const getTimeUntilClass = () => {
    if (!nextClass) return "";
    const classTime = new Date(nextClass.date);
    const now = new Date();
    const diff = classTime.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `in ${days} day${days > 1 ? "s" : ""}`;
    }
    if (hours > 0) {
      return `in ${hours}h ${minutes}m`;
    }
    return `in ${minutes} minutes`;
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${user?.name?.split(" ")[0] || "Student"}!`}
        subtitle={user?.courses?.length ? `Courses: ${user.courses.join(", ")}` : "Ready to learn something new today?"}
      />

      {nextClass && (
        <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white border-0">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3 mb-4">
              <Clock className="h-5 w-5 mt-0.5" />
              <div>
                <p className="text-white/80 text-sm">Your next class starts {getTimeUntilClass()}</p>
                <h3 className="text-xl font-bold mt-1">{nextClass.title}</h3>
                <p className="text-white/70 text-sm mt-1">{nextClass.instructor}</p>
              </div>
            </div>
            {nextClass.meetLink && (
              <Button
                variant="secondary"
                className="w-full bg-white text-blue-600"
                onClick={() => window.open(nextClass.meetLink!, "_blank")}
                data-testid="button-join-next-class"
              >
                Join Google Meet
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {!nextClass && !classesLoading && (
        <Card className="bg-gradient-to-br from-gray-400 to-gray-500 text-white border-0">
          <CardContent className="pt-6 text-center">
            <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-80" />
            <p className="text-white/80">No upcoming classes scheduled</p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Upcoming Classes</CardTitle>
            </div>
            <Link href="/student/classes">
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
              <>
                {nextClass && (
                  <ClassCard
                    id={nextClass.id}
                    title={nextClass.title}
                    course={nextClass.course || "General"}
                    startTime={nextClass.date instanceof Date ? nextClass.date.toISOString() : String(nextClass.date)}
                    meetLink={nextClass.meetLink || undefined}
                    instructor={nextClass.instructor}
                    isUpcoming
                  />
                )}
                {otherUpcomingClasses.map((cls) => (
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
              </>
            ) : (
              <p className="text-center py-4 text-muted-foreground text-sm">No upcoming classes</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-4">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-teal-500" />
              <CardTitle className="text-lg">Latest Opportunities</CardTitle>
            </div>
            <Link href="/student/jobs">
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
                  applicationLink={job.applicationLink || undefined}
                  createdAt={job.createdAt instanceof Date ? job.createdAt.toISOString() : String(job.createdAt)}
                />
              ))
            ) : (
              <p className="text-center py-4 text-muted-foreground text-sm">No opportunities posted yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
