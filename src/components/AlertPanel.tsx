import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  AlertTriangle, 
  Heart, 
  Phone, 
  UserCheck, 
  Clock,
  X,
  CheckCircle
} from "lucide-react";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  message: string;
  timestamp: string;
  source: string;
  actions?: {
    label: string;
    type: "primary" | "secondary" | "destructive";
    action: () => void;
  }[];
}

interface AlertPanelProps {
  alerts: Alert[];
  onDismiss: (id: string) => void;
  onAction: (alertId: string, actionIndex: number) => void;
}

const AlertPanel = ({ alerts, onDismiss, onAction }: AlertPanelProps) => {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case "critical":
        return <AlertTriangle className="w-5 h-5 text-destructive" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-status-warning" />;
      case "info":
        return <CheckCircle className="w-5 h-5 text-accent" />;
      default:
        return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getAlertBorder = (type: string) => {
    switch (type) {
      case "critical":
        return "border-destructive/50 shadow-vital";
      case "warning":
        return "border-status-warning/50";
      case "info":
        return "border-accent/50";
      default:
        return "border-border/50";
    }
  };

  const getButtonVariant = (type: "primary" | "secondary" | "destructive") => {
    switch (type) {
      case "primary":
        return "default";
      case "secondary":
        return "outline";
      case "destructive":
        return "destructive";
    }
  };

  if (alerts.length === 0) {
    return (
      <Card className="medical-card p-6">
        <div className="flex items-center gap-3 text-status-normal">
          <CheckCircle className="w-6 h-6" />
          <div>
            <h3 className="font-semibold">All Systems Normal</h3>
            <p className="text-sm text-muted-foreground">No active alerts or warnings</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Heart className="w-6 h-6 text-vital-heart animate-heartbeat" />
        <h2 className="text-xl font-semibold text-foreground">Active Alerts</h2>
        <Badge variant="destructive" className="ml-auto">
          {alerts.length} Alert{alerts.length > 1 ? 's' : ''}
        </Badge>
      </div>
      
      {alerts.map((alert) => (
        <Card 
          key={alert.id} 
          className={cn(
            "medical-card p-6 transition-all duration-300",
            getAlertBorder(alert.type),
            alert.type === "critical" && "animate-pulse-vital"
          )}
        >
          <div className="flex items-start gap-4">
            <div className="pt-1">
              {getAlertIcon(alert.type)}
            </div>
            
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{alert.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{alert.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <UserCheck className="w-3 h-3" />
                      <span>{alert.source}</span>
                    </div>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDismiss(alert.id)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              {alert.actions && alert.actions.length > 0 && (
                <div className="flex items-center gap-2 mt-4">
                  {alert.actions.map((action, index) => (
                    <Button
                      key={index}
                      variant={getButtonVariant(action.type)}
                      size="sm"
                      onClick={() => onAction(alert.id, index)}
                      className="text-xs"
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default AlertPanel;