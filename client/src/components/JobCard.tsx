import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, Calendar, MapPin, Bell, ExternalLink } from "lucide-react";

interface JobCardProps {
  id: string;
  title: string;
  description: string;
  company?: string;
  location?: string;
  type?: string;
  salary?: string;
  isNotice?: boolean;
  applicationLink?: string;
  createdAt: string;
}

export function JobCard({ 
  id, 
  title, 
  description, 
  company, 
  location, 
  type, 
  salary, 
  isNotice,
  applicationLink,
  createdAt 
}: JobCardProps) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Card className="p-5" data-testid={`job-card-${id}`}>
      <div className="flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className={`p-2.5 rounded-lg shrink-0 ${isNotice ? "bg-gradient-to-br from-amber-500 to-orange-500" : "bg-gradient-to-br from-teal-500 to-emerald-500"}`}>
            {isNotice ? (
              <Bell className="h-5 w-5 text-white" />
            ) : (
              <Briefcase className="h-5 w-5 text-white" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <h3 className="font-semibold text-base">{title}</h3>
              {type && (
                <Badge variant={isNotice ? "secondary" : "outline"} className="shrink-0">
                  {type}
                </Badge>
              )}
            </div>
            {company && (
              <p className="text-sm text-muted-foreground mt-0.5">{company}</p>
            )}
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{description}</p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          {location && (
            <div className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              <span>{location}</span>
            </div>
          )}
          {salary && (
            <Badge variant="secondary" className="text-xs">
              {salary}
            </Badge>
          )}
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>Posted {formatDate(createdAt)}</span>
          </div>
        </div>

        {applicationLink && (
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full mt-1"
            onClick={() => window.open(applicationLink, "_blank")}
            data-testid={`button-apply-${id}`}
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            Apply Now
          </Button>
        )}
      </div>
    </Card>
  );
}
