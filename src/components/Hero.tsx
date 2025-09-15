import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, MapPin, BarChart3, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-dark-ocean.jpg";

export const Hero = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Camera,
      title: "Citizen Reporting",
      description: "Report ocean hazards instantly with geotagged photos and descriptions"
    },
    {
      icon: MapPin,
      title: "Interactive Mapping",
      description: "Visualize hazards on real-time maps with hotspot detection"
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description: "Track trends and patterns in ocean safety and environmental data"
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Join a global network of ocean safety advocates and researchers"
    }
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Ocean monitoring and safety"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 ocean-gradient opacity-70"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground animate-float">
              Protecting Our
              <span className="block depth-gradient bg-clip-text text-transparent">
                Ocean Together
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
              A comprehensive platform for reporting, monitoring, and visualizing ocean hazards.
              Empowering communities to safeguard marine environments through citizen science and real-time data.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Button
                onClick={() => navigate("/report")}
                size="lg"
                className="text-lg px-8 py-6 ocean-gradient hover:glow-purple-intense transition-wave text-primary-foreground ocean-shadow"
              >
                <Camera className="h-5 w-5 mr-2" />
                Report Ocean Hazard
              </Button>
              <Button
                onClick={() => navigate("/dashboard")}
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 bg-card/20 border-primary/30 text-primary-foreground hover:bg-card/40 hover:glow-purple transition-wave"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                View Dashboard
              </Button>
            </div>
          </div>
        </div>

        {/* Animated Wave Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 z-10">
          <svg
            viewBox="0 0 1200 120"
            className="w-full h-full animate-wave"
            fill="hsl(var(--background))"
          >
            <path d="M0,60 Q300,120 600,60 T1200,60 V120 H0 V60 Z" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Ocean Monitoring
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced tools and community-driven data to protect our marine ecosystems
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="p-6 text-center hover:glow-purple transition-wave cursor-pointer group card-shadow"
                >
                  <div className="ocean-gradient p-3 rounded-full w-fit mx-auto mb-4 group-hover:animate-float group-hover:glow-purple-intense">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};