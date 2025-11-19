import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { Service } from "@/hooks/useServices";

type CTAProps = {
  title?: string;
  text?: string;
  buttonText?: string;
  buttonHref?: string;
  service?: Service;
};

export const CTASection = ({
  title,
  text,
  buttonText,
  buttonHref,
  service,
}: CTAProps) => {
  const _title = title ?? "Ready to strengthen your security?";
  const _text =
    text ??
    service?.description ??
    "Get a free assessment and discover how we can reduce risk and improve uptime.";
  const _btnText = buttonText ?? "Get Started Today";
  const _btnHref = buttonHref ?? "/contact";

  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>
      
      <div className="container text-center">
        <h2 className="mb-6 text-xl md:text-2xl font-bold text-foreground tracking-tight">{_title}</h2>
        <p className="mb-10 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">{_text}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg" className="px-8 shadow-lg hover:shadow-xl transition-all duration-300">
            <Link to={_btnHref}>{_btnText}</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="px-8">
            <Link to="/services">Learn More</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
