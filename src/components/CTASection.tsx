import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { Product } from "@/hooks/useProducts";

type CTAProps = {
  title?: string;
  text?: string;
  buttonText?: string;
  buttonHref?: string;
  product?: Product;
};

export const CTASection = ({
  title,
  text,
  buttonText,
  buttonHref,
  product,
}: CTAProps) => {
  // Use product description if provided
  const _title = title ?? "Ready to strengthen your security?";
  const _text =
    text ??
    product?.description ??
    "Get a free assessment and discover how we can reduce risk and improve uptime.";
  const _btnText = buttonText ?? "Explore our solutions";
  const _btnHref = buttonHref ?? "/contact";

  return (
    <section className="bg-muted/30 py-16 animate-fade-in">
      <div className="container text-center">
        <h2 className="mb-4 text-3xl font-bold text-foreground animate-scale-in">{_title}</h2>
        <p className="mb-8 text-muted-foreground max-w-2xl mx-auto">{_text}</p>
        <Button asChild size="lg" variant="outline" className="bg-background text-foreground border-2 border-foreground hover:bg-foreground hover:text-background transition-all duration-300 hover:scale-105 hover:shadow-xl">
          <Link to={_btnHref}>{_btnText}</Link>
        </Button>
      </div>
    </section>
  );
};
