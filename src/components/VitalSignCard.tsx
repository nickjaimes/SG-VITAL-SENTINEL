import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Heart, Droplets, Activity, Gauge } from "lucide-react";

interface VitalSignCardProps {
  type: "heart" | "oxygen" | "pressure" | "glucose";
  value: number;
  unit: string;
  status: "normal" | "warning" | "critical";
  trend?: "up" | "down" | "stable";
  timestamp?: string;
}

const VitalSignCard = ({ type, value, unit, status, trend, timestamp }: VitalSignCardProps) => {
  const getIcon = () => {
    switch (type) {
      case "heart":
        return <Heart className="w-6 h-6 text-vital-heart animate-heartbeat" />;
      case "oxygen":
        return <Droplets className="w-6 h-6 text-vital-oxygen" />;
      case "pressure":
        return <Activity className="w-6 h-6 text-vital-pressure" />;
      case "glucose":
        return <Gauge className="w-6 h-6 text-vital-glucose" />;
    }
  };

  const getTitle = () => {
    switch (type) {
      case "heart":
        return "Heart Rate";
      case "oxygen":
        return "Blood Oxygen";
      case "pressure":
        return "Blood Pressure";
      case "glucose":
        return "Glucose Level";
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "normal":
        return "text-status-normal";
      case "warning":
        return "text-status-warning";
      case "critical":
        return "text-status-critical";
    }
  };

  const getTrendIcon = () => {
    if (!trend) return null;
    switch (trend) {
      case "up":
        return "↗️";
      case "down":
        return "↘️";
      case "stable":
        return "→";
    }
  };

  return (
    <Card className={cn(
      "medical-card p-6 transition-all duration-300 hover:shadow-vital border-border/50",
      status === "critical" && "border-destructive/50 shadow-vital"
    )}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          {getIcon()}
          <div>
            <h3 className="font-semibold text-foreground">{getTitle()}</h3>
            <p className="text-sm text-muted-foreground">{timestamp || "Live"}</p>
          </div>
        </div>
        {trend && (
          <div className="text-lg">{getTrendIcon()}</div>
        )}
      </div>
      
      <div className="mt-4">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-foreground">{value}</span>
          <span className="text-lg text-muted-foreground">{unit}</span>
        </div>
        <div className={cn("text-sm font-medium mt-1", getStatusColor())}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </div>
      </div>

      {/* Visual indicator bar */}
      <div className="mt-4 h-2 bg-border rounded-full overflow-hidden">
        <div 
          className={cn(
            "h-full transition-all duration-1000 rounded-full",
            type === "heart" && "bg-vital-heart",
            type === "oxygen" && "bg-vital-oxygen", 
            type === "pressure" && "bg-vital-pressure",
            type === "glucose" && "bg-vital-glucose",
            status === "critical" && "animate-pulse-vital"
          )}
          style={{ width: `${Math.min(value / (type === "heart" ? 120 : type === "oxygen" ? 100 : type === "glucose" ? 200 : 140) * 100, 100)}%` }}
        />
      </div>
    </Card>
  );
};

export default VitalSignCard;