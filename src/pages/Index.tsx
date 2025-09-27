import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import VitalSignCard from "@/components/VitalSignCard";
import SystemStatusCard from "@/components/SystemStatusCard";
import WorkflowStep from "@/components/WorkflowStep";
import AlertPanel from "@/components/AlertPanel";
import sgVitalLogo from "@/assets/sg-vital-logo.png";
import { 
  Shield, 
  Brain, 
  Eye, 
  Activity, 
  Users, 
  Settings,
  Bell,
  Heart
} from "lucide-react";

const Index = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [alerts, setAlerts] = useState([
    {
      id: "1",
      type: "critical" as const,
      title: "Irregular Heart Rhythm Detected",
      message: "Patient shows signs of atrial fibrillation. Immediate medical attention recommended.",
      timestamp: "2 minutes ago",
      source: "Wearable ECG Monitor",
      actions: [
        { label: "Call Emergency", type: "destructive" as const, action: () => {} },
        { label: "Contact Doctor", type: "primary" as const, action: () => {} },
        { label: "Notify Family", type: "secondary" as const, action: () => {} }
      ]
    },
    {
      id: "2", 
      type: "warning" as const,
      title: "Blood Pressure Elevation",
      message: "Systolic pressure consistently above 140 mmHg for the past hour.",
      timestamp: "15 minutes ago",
      source: "Smart Blood Pressure Cuff",
      actions: [
        { label: "Schedule Checkup", type: "primary" as const, action: () => {} },
        { label: "Medication Reminder", type: "secondary" as const, action: () => {} }
      ]
    }
  ]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDismissAlert = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const handleAlertAction = (alertId: string, actionIndex: number) => {
    console.log(`Alert ${alertId} action ${actionIndex} triggered`);
    // Handle alert actions here
  };

  return (
    <div className="min-h-screen bg-gradient-medical">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={sgVitalLogo} alt="SG Vital Sentinel" className="w-12 h-12" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">SG VITAL SENTINEL</h1>
                <p className="text-sm text-muted-foreground">Hybrid Human Health Analyzer + Guardian</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">
                  {currentTime.toLocaleTimeString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  {currentTime.toLocaleDateString()}
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button variant="outline" size="sm" className="relative">
                  <Bell className="w-4 h-4" />
                  {alerts.length > 0 && (
                    <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 text-xs bg-destructive">
                      {alerts.length}
                    </Badge>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Vital Signs */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Activity className="w-6 h-6 text-primary" />
                Live Vital Signs
              </h2>
              <div className="space-y-4">
                <VitalSignCard
                  type="heart"
                  value={78}
                  unit="bpm"
                  status="normal"
                  trend="stable"
                  timestamp="Live"
                />
                <VitalSignCard
                  type="oxygen"
                  value={98}
                  unit="%"
                  status="normal"
                  trend="up"
                  timestamp="Live"
                />
                <VitalSignCard
                  type="pressure"
                  value={145}
                  unit="mmHg"
                  status="warning"
                  trend="up"
                  timestamp="Live"
                />
                <VitalSignCard
                  type="glucose"
                  value={95}
                  unit="mg/dL"
                  status="normal"
                  trend="stable"
                  timestamp="2m ago"
                />
              </div>
            </div>

            {/* System Status */}
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Shield className="w-6 h-6 text-primary" />
                System Status
              </h2>
              <div className="space-y-3">
                <SystemStatusCard
                  system="sentinel"
                  status="active"
                  lastUpdate="Just now"
                />
                <SystemStatusCard
                  system="trinity"
                  status="analyzing"
                  lastUpdate="30s ago"
                />
                <SystemStatusCard
                  system="eagle"
                  status="active"
                  lastUpdate="Just now"
                />
                <SystemStatusCard
                  system="protect"
                  status="alert"
                  lastUpdate="2m ago"
                  activeAlerts={2}
                />
              </div>
            </div>
          </div>

          {/* Center Column - Workflow & Analysis */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Brain className="w-6 h-6 text-accent" />
                Guardian Workflow
              </h2>
              <div className="space-y-4">
                <WorkflowStep
                  step="detect"
                  status="completed"
                  title="DETECT"
                  description="Monitoring vital signs and symptoms"
                  details={[
                    "Heart rate: 78 bpm (normal)",
                    "Blood pressure: 145/92 mmHg (elevated)",
                    "Oxygen saturation: 98% (normal)",
                    "Glucose: 95 mg/dL (normal)"
                  ]}
                  timestamp="Continuous monitoring active"
                />
                <WorkflowStep
                  step="analyze"
                  status="active"
                  title="ANALYZE"
                  description="TRINITY AI identifying patterns and anomalies"
                  details={[
                    "Correlating BP elevation with recent stress markers",
                    "Analyzing 24h trend patterns",
                    "Cross-referencing with medication schedule"
                  ]}
                  timestamp="Analysis in progress..."
                />
                <WorkflowStep
                  step="explain"
                  status="completed"
                  title="EXPLAIN"
                  description="AI Assistant interpreting symptoms"
                  details={[
                    "Elevated BP likely stress-related",
                    "No immediate cardiac emergency",
                    "Recommend lifestyle modifications"
                  ]}
                  timestamp="Completed 1 minute ago"
                />
                <WorkflowStep
                  step="guide"
                  status="active"
                  title="GUIDE"
                  description="Providing personalized recommendations"
                  details={[
                    "Suggest 10-minute breathing exercise",
                    "Schedule BP check in 2 hours",
                    "Consider contacting healthcare provider"
                  ]}
                  timestamp="Recommendations ready"
                />
                <WorkflowStep
                  step="protect"
                  status="error"
                  title="PROTECT"
                  description="Escalating alerts to caregivers"
                  details={[
                    "Emergency contact attempted",
                    "Healthcare provider notification pending",
                    "Family member alert sent"
                  ]}
                  timestamp="Alert protocols activated"
                />
              </div>
            </div>
          </div>

          {/* Right Column - Alerts & Actions */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Heart className="w-6 h-6 text-vital-heart animate-heartbeat" />
                Health Guardian
              </h2>
              <AlertPanel
                alerts={alerts}
                onDismiss={handleDismissAlert}
                onAction={handleAlertAction}
              />
            </div>

            {/* Quick Actions */}
            <Card className="medical-card p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Emergency Contacts
              </h3>
              <div className="space-y-3">
                <Button variant="destructive" className="w-full">
                  🚨 Call Emergency Services
                </Button>
                <Button variant="outline" className="w-full">
                  📞 Contact Primary Care Doctor
                </Button>
                <Button variant="outline" className="w-full">
                  👨‍👩‍👧‍👦 Notify Family Members
                </Button>
                <Button variant="outline" className="w-full">
                  🏥 Schedule Telehealth Appointment
                </Button>
              </div>
            </Card>

            {/* Device Status */}
            <Card className="medical-card p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-vital-oxygen" />
                Connected Devices
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Apple Watch Series 9</span>
                  <Badge className="bg-status-normal text-white">Connected</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">ECG Patch Monitor</span>
                  <Badge className="bg-status-normal text-white">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Smart BP Cuff</span>
                  <Badge className="bg-status-warning text-primary-foreground">Low Battery</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Glucose Monitor</span>
                  <Badge className="bg-status-normal text-white">Synced</Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
