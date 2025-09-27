import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Shield, Brain, Eye, AlertTriangle, CheckCircle, Clock } from "lucide-react";

interface SystemStatusCardProps {
  system: "sentinel" | "trinity" | "eagle" | "protect";
  status: "active" | "analyzing" | "alert" | "standby";
  lastUpdate?: string;
  activeAlerts?: number;
}

const SystemStatusCard = ({ system, status, lastUpdate, activeAlerts }: SystemStatusCardProps) => {
  const getSystemInfo = () => {
    switch (system) {
      case "sentinel":
        return {
          name: "SG VITAL SENTINEL",
          description: "Core Monitoring System",
          icon: Shield,
          color: "text-primary"
        };
      case "trinity":
        return {
          name: "TRINITY AI",
          description: "Analysis Engine",
          icon: Brain,
          color: "text-accent"
        };
      case "eagle":
        return {
          name: "EAGLE EYE",
          description: "Visualization Layer",
          icon: Eye,
          color: "text-vital-oxygen"
        };
      case "protect":
        return {
          name: "AUTO-PROTECT",
          description: "Guardian Runbooks",
          icon: Shield,
          color: "text-vital-heart"
        };
    }
  };

  const getStatusInfo = () => {
    switch (status) {
      case "active":
        return {
          label: "Active",
          color: "bg-status-normal text-white",
          icon: CheckCircle
        };
      case "analyzing":
        return {
          label: "Analyzing",
          color: "bg-status-warning text-primary-foreground",
          icon: Brain
        };
      case "alert":
        return {
          label: "Alert",
          color: "bg-status-critical text-white",
          icon: AlertTriangle
        };
      case "standby":
        return {
          label: "Standby",
          color: "bg-muted text-muted-foreground",
          icon: Clock
        };
    }
  };

  const systemInfo = getSystemInfo();
  const statusInfo = getStatusInfo();
  const IconComponent = systemInfo.icon;
  const StatusIcon = statusInfo.icon;

  return (
    <Card className={cn(
      "medical-card p-6 transition-all duration-300 hover:shadow-medical",
      status === "alert" && "border-destructive/50 shadow-vital"
    )}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("p-2 rounded-lg bg-medical-card", systemInfo.color)}>
            <IconComponent className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{systemInfo.name}</h3>
            <p className="text-sm text-muted-foreground">{systemInfo.description}</p>
          </div>
        </div>
        
        <Badge className={statusInfo.color}>
          <StatusIcon className="w-3 h-3 mr-1" />
          {statusInfo.label}
        </Badge>
      </div>

      <div className="mt-4 space-y-2">
        {lastUpdate && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Last update: {lastUpdate}</span>
          </div>
        )}
        
        {activeAlerts !== undefined && activeAlerts > 0 && (
          <div className="flex items-center gap-2 text-sm text-destructive">
            <AlertTriangle className="w-4 h-4" />
            <span>{activeAlerts} active alert{activeAlerts > 1 ? 's' : ''}</span>
          </div>
        )}
      </div>

      {/* System activity indicator */}
      <div className="mt-4">
        <div className="h-1 bg-border rounded-full overflow-hidden">
          <div 
            className={cn(
              "h-full transition-all duration-1000",
              status === "active" && "bg-status-normal w-full",
              status === "analyzing" && "bg-status-warning w-3/4 animate-scan-line",
              status === "alert" && "bg-status-critical w-full animate-pulse-vital",
              status === "standby" && "bg-muted w-1/4"
            )}
          />
        </div>
      </div>
    </Card>
  );
};

export default SystemStatusCard;