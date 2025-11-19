import { Card, CardContent } from "@/components/ui/card";
import { Users, Shield, Zap, Clock } from "lucide-react";

interface TargetOrgData {
  title: string;
  description: string;
  organizations: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
}

const defaultData: TargetOrgData = {
  title: "Built for Small and Mid-Sized Organizations",
  description: "Enterprise-grade protection designed for businesses without dedicated security teams",
  organizations: [
    {
      icon: "users",
      title: "Professional Services Firms",
      description: "Law firms, accounting practices, and consulting agencies handling sensitive client information need protection from data leaks and targeted attacks."
    },
    {
      icon: "shield",
      title: "Healthcare Organizations",
      description: "Medical practices and clinics need HIPAA-compliant email security to protect patient data from phishing and accidental disclosure."
    },
    {
      icon: "zap",
      title: "Financial Services",
      description: "Banks, credit unions, and financial advisors face constant fraud attempts and need robust protection against wire fraud and account takeover attacks."
    },
    {
      icon: "clock",
      title: "Growing Businesses",
      description: "Companies scaling quickly need security that grows with them—without requiring a dedicated security team or expensive infrastructure."
    }
  ]
};

const iconMap = {
  users: Users,
  shield: Shield,
  zap: Zap,
  clock: Clock,
};

export const TargetOrganizations = ({ data = defaultData }: { data?: TargetOrgData }) => {
  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4">
          {data.title}
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          {data.description}
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {data.organizations.map((org, index) => {
          const IconComponent = iconMap[org.icon as keyof typeof iconMap] || Users;
          
          return (
            <Card key={index} className="border border-border/50 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 bg-card">
              <CardContent className="p-6">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <IconComponent className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {org.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {org.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
