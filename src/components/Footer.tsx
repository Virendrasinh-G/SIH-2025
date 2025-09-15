import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Waves,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Facebook,
  Instagram,
  Linkedin,
  AlertCircle,
  Shield,
  Users
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Footer = () => {
  const navigate = useNavigate();

  const quickLinks = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Report Hazard", path: "/report" },
    { name: "Interactive Map", path: "/map" },
    { name: "Contact Us", path: "/contact" }
  ];

  const resources = [
    { name: "Safety Guidelines", path: "/safety" },
    { name: "Emergency Contacts", path: "/emergency" },
    { name: "Data Export", path: "/export" },
    { name: "API Documentation", path: "/docs" }
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" }
  ];

  return (
    <footer className="relative bg-card border-t">
      {/* Wave decoration */}
      <div className="absolute top-0 left-0 right-0 h-8 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          className="w-full h-full animate-wave"
          fill="hsl(var(--primary))"
        >
          <path d="M0,60 Q300,0 600,60 T1200,60 V0 H0 V60 Z" opacity="0.1" />
        </svg>
      </div>

      <div className="container mx-auto px-4 pt-16 pb-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="ocean-gradient p-2 rounded-lg">
                <Waves className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                Ocean Sentinel

              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Protecting India’s vast coastline through community-driven reporting and
              real-time monitoring of ocean hazards.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Button
                    key={index}
                    variant="ghost"
                    size="sm"
                    className="h-10 w-10 p-0 hover:ocean-gradient hover:text-primary-foreground transition-wave"
                    asChild
                  >
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-primary" />
              Quick Access
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-muted-foreground hover:text-primary justify-start"
                    onClick={() => navigate(link.path)}
                  >
                    {link.name}
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Resources
            </h3>
            <ul className="space-y-2">
              {resources.map((resource, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-muted-foreground hover:text-primary justify-start"
                    onClick={() => navigate(resource.path)}
                  >
                    {resource.name}
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Contact Us
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-sm">support@oceanguard.org</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-sm">+1 (555) OCEAN-01</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-sm">Marine Research Center<br />1234 Ocean Drive</span>
              </div>
            </div>

            {/* Emergency Notice */}
            <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3">
              <p className="text-xs font-medium text-destructive mb-1">
                🚨 Emergency Situations
              </p>
              <p className="text-xs text-destructive/80">
                For immediate threats, contact local emergency services: 911
              </p>
            </div>
          </div>
        </div>

        <Separator className="mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-muted-foreground">
            <span>© 2024 Ocean Sentinel. All rights reserved.</span>
            <div className="flex space-x-4">
              <Button variant="ghost" className="h-auto p-0 text-xs text-muted-foreground hover:text-primary">
                Privacy Policy
              </Button>
              <Button variant="ghost" className="h-auto p-0 text-xs text-muted-foreground hover:text-primary">
                Terms of Service
              </Button>
              <Button variant="ghost" className="h-auto p-0 text-xs text-muted-foreground hover:text-primary">
                Cookie Policy
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'hsl(var(--success))' }}></div>
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};