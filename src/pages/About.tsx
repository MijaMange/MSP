import { Helmet } from "react-helmet";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Shield, Users, Target, Handshake } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>About Us - DenverInfra</title>
        <meta name="description" content="Learn about DenverInfra - Your trusted partner for modern cloud & IT solutions" />
      </Helmet>
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground tracking-tight">
            Your Trusted Partner for Modern Cloud & IT Solutions
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            DenverInfra helps mid-sized businesses modernize their IT, adopt secure SaaS platforms, and operate with confidence in an increasingly complex digital landscape.
          </p>
          <p className="text-sm md:text-base text-muted-foreground font-medium">
            Denver • Boulder • Colorado Springs • Serving Clients Across the U.S.
          </p>
        </div>
      </section>

      {/* KPI Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm md:text-base text-muted-foreground">U.S. Businesses Supported</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-sm md:text-base text-muted-foreground">Phishing Detection Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm md:text-base text-muted-foreground">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">2020</div>
              <div className="text-sm md:text-base text-muted-foreground">Founded in Colorado</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-gradient-to-br from-muted/30 to-background">
        <div className="container max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Our Core Values</h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide every recommendation and partnership we make.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">Security First</h3>
                  <p className="text-muted-foreground">
                    Every recommendation prioritizes your company's data protection.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">Expert Guidance</h3>
                  <p className="text-muted-foreground">
                    We help you choose and implement the right cloud and SaaS tools.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">SMB Focused</h3>
                  <p className="text-muted-foreground">
                    Tailored solutions designed specifically for mid-sized organizations.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Handshake className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">Long-Term Partnership</h3>
                  <p className="text-muted-foreground">
                    We only recommend solutions we would use ourselves.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Ready to Modernize Your Business?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed">
            Let's discuss how we can help you secure your IT environment, streamline daily operations, and adopt the right SaaS tools for your team.
          </p>
          <Button asChild size="lg" className="px-8">
            <Link to="/contact">Book a Consultation</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
