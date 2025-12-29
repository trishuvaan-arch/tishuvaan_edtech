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
import { useToast } from "@/hooks/use-toast";
import { Calendar, Link as LinkIcon } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLocation } from "wouter";

const courses = ["Web Development", "Data Science", "Mobile Development", "UI/UX Design"];

export default function CreateClass() {
  const [title, setTitle] = useState("");
  const [instructor, setInstructor] = useState("");
  const [course, setCourse] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [duration, setDuration] = useState("1 hour");
  const [meetLink, setMeetLink] = useState("");
  const [description, setDescription] = useState("");
  const { toast } = useToast();
  const [, navigate] = useLocation();

  const createClassMutation = useMutation({
    mutationFn: async (classData: any) => {
      const response = await apiRequest("POST", "/api/classes", classData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/classes"] });
      toast({
        title: "Class scheduled successfully",
        description: `"${title}" has been scheduled for ${date}.`,
      });
      navigate("/admin/classes");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to schedule class",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const dateTime = new Date(`${date}T${startTime}`);
    
    createClassMutation.mutate({
      title,
      instructor,
      date: dateTime.toISOString(),
      duration,
      meetLink,
      description,
      course,
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Schedule Class"
        subtitle="Create a new class session with Google Meet"
      />

      <Card className="max-w-2xl">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title">Class Title</Label>
              <Input
                id="title"
                placeholder="Enter class title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                data-testid="input-class-title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="instructor">Instructor Name</Label>
              <Input
                id="instructor"
                placeholder="Enter instructor name"
                value={instructor}
                onChange={(e) => setInstructor(e.target.value)}
                required
                data-testid="input-class-instructor"
              />
            </div>

            <div className="space-y-2">
              <Label>Course</Label>
              <Select value={course} onValueChange={setCourse} required>
                <SelectTrigger data-testid="select-class-course">
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  data-testid="input-class-date"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                  data-testid="input-class-start-time"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Duration</Label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger data-testid="select-class-duration">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30 minutes">30 minutes</SelectItem>
                  <SelectItem value="1 hour">1 hour</SelectItem>
                  <SelectItem value="1.5 hours">1.5 hours</SelectItem>
                  <SelectItem value="2 hours">2 hours</SelectItem>
                  <SelectItem value="3 hours">3 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="meetLink">Google Meet Link</Label>
              <div className="relative">
                <Input
                  id="meetLink"
                  type="url"
                  placeholder="https://meet.google.com/..."
                  value={meetLink}
                  onChange={(e) => setMeetLink(e.target.value)}
                  required
                  className="pl-10"
                  data-testid="input-class-meet-link"
                />
                <LinkIcon className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Enter class description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                data-testid="input-class-description"
              />
            </div>

            <Button
              type="submit"
              className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-purple-600"
              disabled={createClassMutation.isPending}
              data-testid="button-schedule-class"
            >
              {createClassMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Scheduling...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Schedule Class
                </span>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
