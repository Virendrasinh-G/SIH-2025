import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Footer } from "@/components/Footer";
import {
  AlertTriangle,
  MapPin,
  Clock,
  Users,
  TrendingUp,
  Eye,
  CheckCircle,
  XCircle
} from "lucide-react";

export const Dashboard = () => {
  const recentReports = [
    {
      id: 1,
      type: "Oil Spill",
      location: "Pacific Coast, CA",
      time: "2 hours ago",
      status: "verified",
      urgency: "high"
    },
    {
      id: 2,
      type: "Marine Debris",
      location: "Gulf of Mexico, TX",
      time: "5 hours ago",
      status: "pending",
      urgency: "medium"
    },
    {
      id: 3,
      type: "Stranded Animal",
      location: "Atlantic Shore, FL",
      time: "1 day ago",
      status: "resolved",
      urgency: "low"
    },
    {
      id: 4,
      type: "Water Pollution",
      location: "Hudson River, NY",
      time: "2 days ago",
      status: "investigating",
      urgency: "high"
    }
  ];

  const stats = [
    { label: "Active Reports", value: "147", change: "+12%", icon: AlertTriangle },
    { label: "Verified Incidents", value: "89", change: "+8%", icon: CheckCircle },
    { label: "Community Contributors", value: "2,341", change: "+23%", icon: Users },
    { label: "Areas Monitored", value: "156", change: "+5%", icon: MapPin }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified": return "default";
      case "pending": return "secondary";
      case "resolved": return "outline";
      case "investigating": return "destructive";
      default: return "secondary";
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high": return "destructive";
      case "medium": return "secondary";
      case "low": return "outline";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Ocean Safety Dashboard
            </h1>
            <p className="text-lg text-muted-foreground">
              Real-time monitoring and analysis of ocean hazard reports
            </p>
          </div>

          <div className="flex gap-3 mt-4 md:mt-0">
            <Select defaultValue="all-regions">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-regions">All Regions</SelectItem>
                <SelectItem value="pacific">Pacific Coast</SelectItem>
                <SelectItem value="atlantic">Atlantic Coast</SelectItem>
                <SelectItem value="gulf">Gulf of Mexico</SelectItem>
                <SelectItem value="great-lakes">Great Lakes</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="7-days">
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Time range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24-hours">24 Hours</SelectItem>
                <SelectItem value="7-days">7 Days</SelectItem>
                <SelectItem value="30-days">30 Days</SelectItem>
                <SelectItem value="90-days">90 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="card-shadow hover:wave-shadow transition-wave">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">
                        {stat.label}
                      </p>
                      <p className="text-2xl font-bold text-foreground">
                        {stat.value}
                      </p>
                      <p className="text-sm font-medium" style={{ color: 'hsl(var(--success))' }}>
                        {stat.change} from last week
                      </p>
                    </div>
                    <div className="ocean-gradient p-3 rounded-full">
                      <Icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Reports */}
          <div className="lg:col-span-2">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Reports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentReports.map((report) => (
                    <div
                      key={report.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-foreground">
                            {report.type}
                          </h3>
                          <Badge variant={getStatusColor(report.status)}>
                            {report.status}
                          </Badge>
                          <Badge variant={getUrgencyColor(report.urgency)}>
                            {report.urgency}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {report.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {report.time}
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="mt-6 text-center">
                  <Button variant="outline" className="w-full">
                    View All Reports
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Analytics */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full ocean-gradient text-primary-foreground">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Create Alert
                </Button>
                <Button variant="outline" className="w-full">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
                <Button variant="outline" className="w-full">
                  <MapPin className="h-4 w-4 mr-2" />
                  View Map
                </Button>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <div className="space-y-3">
                <span className="text-sm text-muted-foreground">API Status</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'hsl(var(--success))' }}></div>
                  <span className="text-sm" style={{ color: 'hsl(var(--success))' }}>Operational</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Data Sync</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'hsl(var(--success))' }}></div>
                  <span className="text-sm" style={{ color: 'hsl(var(--success))' }}>Up to date</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Map Services</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'hsl(var(--warning))' }}></div>
                  <span className="text-sm" style={{ color: 'hsl(var(--warning))' }}>Limited</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;