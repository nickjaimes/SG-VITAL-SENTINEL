import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  Search, 
  Brain, 
  MessageCircle, 
  Navigation, 
  Shield,
  CheckCircle,
  Clock,
  AlertTriangle
} from "lucide-react";

interface WorkflowStepProps {
  step: "detect" | "analyze" | "explain" | "guide" | "protect";
  status: "completed" | "active" | "pending" | "error";
  title: string;
  description: string;
  details?: string[];
  timestamp?: string;
}

const WorkflowStep = ({ step, status, title, description, details, timestamp }: WorkflowStepProps) => {
  const getStepIcon = () => {
    switch (step) {
      case "detect":
        return Search;
      case "analyze":
        return Brain;
      case "explain":
        return MessageCircle;
      case "guide":
        return Navigation;
      case "protect":
        return Shield;
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case "completed":
        return CheckCircle;
      case "active":
        return Clock;
      case "pending":
        return Clock;
      case "error":
        return AlertTriangle;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "completed":
        return "text-status-normal";
      case "active":
        return "text-primary";
      case "pending":
        return "text-muted-foreground";
      case "error":
        return "text-destructive";
    }
  };

  const getCardBorder = () => {
    switch (status) {
      case "completed":
        return "border-status-normal/30";
      case "active":
        return "border-primary/50 shadow-glow";
      case "pending":
        return "border-border/30";
      case "error":
        return "border-destructive/50";
    }
  };

  const StepIcon = getStepIcon();
  const StatusIcon = getStatusIcon();

  return (
    <Card className={cn(
      "medical-card p-6 transition-all duration-300",
      getCardBorder(),
      status === "active" && "animate-pulse-vital"
    )}>
      <div className="flex items-start gap-4">
        <div className={cn(
          "p-3 rounded-lg transition-colors",
          status === "completed" && "bg-status-normal/20",
          status === "active" && "bg-primary/20",
          status === "pending" && "bg-muted/20",
          status === "error" && "bg-destructive/20"
        )}>
          <StepIcon className={cn("w-6 h-6", getStatusColor())} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-semibold text-foreground">{title}</h3>
            <Badge variant="outline" className={cn("text-xs", getStatusColor())}>
              <StatusIcon className="w-3 h-3 mr-1" />
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          
          {details && details.length > 0 && (
            <div className="space-y-1">
              {details.map((detail, index) => (
                <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-1 h-1 bg-primary rounded-full" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          )}
          
          {timestamp && (
            <div className="mt-3 text-xs text-muted-foreground">
              {timestamp}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default WorkflowStep;