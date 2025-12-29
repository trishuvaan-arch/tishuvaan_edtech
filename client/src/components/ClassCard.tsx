import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Video, Calendar, User, Trash2 } from "lucide-react";

interface ClassCardProps {
  id: string;
  title: string;
  course: string;
  startTime: string;
  endTime?: string;
  meetLink?: string;
  instructor?: string;
  isUpcoming?: boolean;
  onDelete?: (id: string) => void;
}

export function ClassCard({ id, title, course, startTime, endTime, meetLink, instructor, isUpcoming = false, onDelete }: ClassCardProps) {
  const formatTime = (time: string) => {
    return new Date(time).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (time: string) => {
    return new Date(time).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const handleJoinMeet = () => {
    if (meetLink) {
      window.open(meetLink, "_blank");
    }
  };

  return (
    <Card className="p-5" data-testid={`class-card-${id}`}>
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg leading-tight">{title}</h3>
          <div className="flex items-center gap-2 shrink-0">
            <Badge variant="secondary" className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
              {course}
            </Badge>
            {onDelete && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => onDelete(id)}
                data-testid={`button-delete-class-${id}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(startTime)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{formatTime(startTime)}</span>
          </div>
          {instructor && (
            <div className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              <span>{instructor}</span>
            </div>
          )}
        </div>

        {isUpcoming && meetLink && (
          <Button
            onClick={handleJoinMeet}
            className="w-full mt-2 bg-gradient-to-r from-blue-500 to-purple-600"
            data-testid={`button-join-meet-${id}`}
          >
            <Video className="h-4 w-4 mr-2" />
            Join Google Meet
          </Button>
        )}
      </div>
    </Card>
  );
}
