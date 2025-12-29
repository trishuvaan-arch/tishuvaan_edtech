import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Briefcase, Bell } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLocation } from "wouter";

const jobTypes = ["Full-time", "Part-time", "Internship", "Contract", "Remote"];

export default function CreateJob() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [applicationLink, setApplicationLink] = useState("");
  const [isNotice, setIsNotice] = useState(false);
  const { toast } = useToast();
  const [, navigate] = useLocation();

  const createJobMutation = useMutation({
    mutationFn: async (jobData: any) => {
      const response = await apiRequest("POST", "/api/jobs", jobData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      toast({
        title: isNotice ? "Notice posted successfully" : "Job posted successfully",
        description: `"${title}" has been published.`,
      });
      navigate("/admin/jobs");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create job/notice",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    createJobMutation.mutate({
      title,
      company: isNotice ? "Trishuvaan EdTech" : company,
      location,
      type: isNotice ? "Notice" : type,
      salary: isNotice ? undefined : salary,
      description,
      requirements,
      applicationLink: isNotice ? undefined : applicationLink,
      isNotice,
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Job / Notice"
        subtitle="Post a new job opportunity or notice for students"
      />

      <Card className="max-w-2xl">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                {isNotice ? (
                  <Bell className="h-5 w-5 text-amber-500" />
                ) : (
                  <Briefcase className="h-5 w-5 text-blue-500" />
                )}
                <div>
                  <p className="font-medium">{isNotice ? "Notice" : "Job Posting"}</p>
                  <p className="text-sm text-muted-foreground">
                    {isNotice ? "Campus announcement or event" : "Job opportunity for students"}
                  </p>
                </div>
              </div>
              <Switch
                checked={isNotice}
                onCheckedChange={setIsNotice}
                data-testid="switch-is-notice"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder={isNotice ? "Enter notice title" : "Enter job title"}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                data-testid="input-job-title"
              />
            </div>

            {!isNotice && (
              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input
                  id="company"
                  placeholder="Enter company name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                  data-testid="input-job-company"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder={isNotice ? "e.g., Campus, Online" : "e.g., Remote, New York"}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                  data-testid="input-job-location"
                />
              </div>

              {!isNotice && (
                <div className="space-y-2">
                  <Label>Job Type</Label>
                  <Select value={type} onValueChange={setType} required>
                    <SelectTrigger data-testid="select-job-type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {jobTypes.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            {!isNotice && (
              <div className="space-y-2">
                <Label htmlFor="salary">Salary (Optional)</Label>
                <Input
                  id="salary"
                  placeholder="e.g., $50,000 - $70,000"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  data-testid="input-job-salary"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Enter detailed description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
                data-testid="input-job-description"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="requirements">Requirements (Optional)</Label>
              <Textarea
                id="requirements"
                placeholder="Enter requirements..."
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                rows={3}
                data-testid="input-job-requirements"
              />
            </div>

            {!isNotice && (
              <div className="space-y-2">
                <Label htmlFor="applicationLink">Application Link (Optional)</Label>
                <Input
                  id="applicationLink"
                  type="url"
                  placeholder="https://..."
                  value={applicationLink}
                  onChange={(e) => setApplicationLink(e.target.value)}
                  data-testid="input-job-application-link"
                />
              </div>
            )}

            <Button
              type="submit"
              className={`w-full sm:w-auto ${isNotice ? "bg-gradient-to-r from-amber-500 to-orange-500" : "bg-gradient-to-r from-teal-500 to-emerald-500"}`}
              disabled={createJobMutation.isPending}
              data-testid="button-create-job"
            >
              {createJobMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Publishing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {isNotice ? <Bell className="h-4 w-4" /> : <Briefcase className="h-4 w-4" />}
                  {isNotice ? "Publish Notice" : "Publish Job"}
                </span>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
