import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Footer } from "@/components/Footer";
import { 
  MapPin, 
  Layers, 
  Filter, 
  Zap, 
  AlertTriangle,
  Info
} from "lucide-react";

export const MapPage = () => {
  const mapLayers = [
    { name: "Citizen Reports", active: true, color: "bg-primary" },
    { name: "Verified Incidents", active: true, color: "bg-destructive" },
    { name: "Hotspots", active: true, color: "bg-warning" },
    { name: "Social Media", active: false, color: "bg-accent" },
    { name: "Ocean Currents", active: false, color: "bg-secondary" }
  ];

  const recentIncidents = [
    {
      id: 1,
      type: "Oil Spill",
      severity: "High",
      coordinates: "34.0522°N, 118.2437°W",
      reports: 12,
      verified: true
    },
    {
      id: 2,
      type: "Marine Debris",
      severity: "Medium", 
      coordinates: "40.7128°N, 74.0060°W",
      reports: 5,
      verified: false
    },
    {
      id: 3,
      type: "Pollution Alert",
      severity: "High",
      coordinates: "25.7617°N, 80.1918°W",
      reports: 8,
      verified: true
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Interactive Ocean Map
            </h1>
            <p className="text-lg text-muted-foreground">
              Real-time visualization of ocean hazards and monitoring data
            </p>
          </div>
          
          <div className="flex gap-3 mt-4 md:mt-0">
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Layers className="h-4 w-4" />
              Layers
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Map Container */}
          <div className="lg:col-span-3">
            <Card className="card-shadow h-[600px]">
              <CardContent className="p-0 h-full">
                {/* Placeholder for Map - Ready for Mapbox integration */}
                <div className="h-full w-full relative overflow-hidden rounded-lg">
                  {/* Map Background */}
                  <div className="absolute inset-0 ocean-gradient opacity-20"></div>
                  
                  {/* Map Content Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="ocean-gradient p-6 rounded-full w-fit mx-auto animate-float">
                        <MapPin className="h-12 w-12 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                          Interactive Map Loading
                        </h3>
                        <p className="text-muted-foreground mb-4 max-w-md">
                          This space is ready for Mapbox integration to display real-time ocean hazard locations, 
                          hotspots, and monitoring data.
                        </p>
                        <div className="bg-info/10 border border-primary/20 rounded-lg p-3 text-sm text-muted-foreground">
                          <Info className="h-4 w-4 inline mr-1" />
                          Map functionality requires Mapbox API integration
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sample Map Markers */}
                  <div className="absolute top-20 left-20 animate-pulse">
                    <div className="w-4 h-4 bg-destructive rounded-full border-2 border-primary-foreground shadow-lg"></div>
                  </div>
                  <div className="absolute top-40 right-32 animate-pulse">
                    <div className="w-3 h-3 bg-warning rounded-full border-2 border-primary-foreground shadow-lg"></div>
                  </div>
                  <div className="absolute bottom-32 left-40 animate-pulse">
                    <div className="w-5 h-5 bg-primary rounded-full border-2 border-primary-foreground shadow-lg"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Map Layers */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="h-5 w-5" />
                  Map Layers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mapLayers.map((layer, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${layer.color}`}></div>
                      <span className="text-sm text-foreground">{layer.name}</span>
                    </div>
                    <div className={`w-4 h-4 rounded border-2 ${
                      layer.active 
                        ? 'bg-primary border-primary' 
                        : 'border-border'
                    }`}>
                      {layer.active && (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-1.5 h-1.5 bg-primary-foreground rounded-full"></div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Incidents */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Recent Incidents
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentIncidents.map((incident) => (
                  <div key={incident.id} className="space-y-2 p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-foreground text-sm">
                        {incident.type}
                      </h4>
                      <Badge 
                        variant={incident.severity === 'High' ? 'destructive' : 'secondary'}
                        className="text-xs"
                      >
                        {incident.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {incident.coordinates}
                    </p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        {incident.reports} reports
                      </span>
                      {incident.verified && (
                        <span className="text-success">✓ Verified</span>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Map Stats */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Live Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Active Incidents</span>
                  <span className="text-sm font-medium text-foreground">23</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Hotspots</span>
                  <span className="text-sm font-medium text-foreground">7</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Reports Today</span>
                  <span className="text-sm font-medium text-foreground">41</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Coverage Area</span>
                  <span className="text-sm font-medium text-foreground">156 zones</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default MapPage;