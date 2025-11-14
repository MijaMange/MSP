import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { createLead } from '@/lib/db';
import { config } from '@/config';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useContent } from '@/hooks/useContent';
import { applyTheme } from '@/lib/applyTheme';

const API = "https://express-js-on-vercel-lovat-nine.vercel.app/api/content";

const MICROSOFT_PRESET = {
  background: "#f5f6f8",
  foreground: "#1a1a1a",
  border: "#e5e7eb",
  input: "#e5e7eb",
  ring: "#94a3b8",
  primary: "#0078d4",
  secondary: "#f1f3f6",
  muted: "#eef1f5",
  accent: "#106ebe",
  card: "#ffffff",
  popover: "#ffffff",
  radius: "16px",
} as const;

const formSchema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof formSchema>;

const Contact = () => {
  const [searchParams] = useSearchParams();
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const queryDomain = (searchParams.get("domain") || "").trim().toLowerCase();
  const isPreviewHost = /(?:lovable|tenantflow|launchpad)/i.test(hostname);

  const DOMAIN = useMemo(() => {
    try {
      const persisted = (localStorage.getItem("selectedDomain") || "").trim().toLowerCase();
      if (queryDomain) return queryDomain;
      if (isPreviewHost && persisted) return persisted;
      if (isPreviewHost) return "secure-texas.local";
    } catch {}
    return hostname || "secure-default.local";
  }, [queryDomain, isPreviewHost, hostname]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data } = useContent(API, DOMAIN);

  const headerFromDb = data?.content?.header ?? null;
  const footerFromDb = data?.content?.footer?.default ?? null;
  const contactFromDb = data?.content?.contact?.default ?? null;

  const settingsFromDb = data?.content?.settings ?? null;
  const themeSlug: string = settingsFromDb?.themeSlug ?? "graphite";

  const themeFromDb = (() => {
    const apiTheme = data?.content?.theme;
    if (!apiTheme || typeof apiTheme !== "object") return null;

    let rawTheme: any = null;

    if (themeSlug && (apiTheme as any)[themeSlug]) {
      rawTheme = (apiTheme as any)[themeSlug];
    } else if ((apiTheme as any).default) {
      rawTheme = (apiTheme as any).default;
    } else {
      rawTheme = apiTheme;
    }

    if (rawTheme?.mode === 'dark') {
      const allThemes = Object.entries(apiTheme);
      const lightTheme = allThemes.find(([key, theme]: [string, any]) => 
        theme?.mode === 'light' || theme?.colors?.mode === 'light'
      );
      if (lightTheme) {
        rawTheme = lightTheme[1];
      } else {
        return null;
      }
    }

    if (rawTheme?.colors && typeof rawTheme.colors === "object") {
      return rawTheme.colors;
    }

    if (rawTheme?.background || rawTheme?.primary) {
      return rawTheme;
    }

    return null;
  })();

  useEffect(() => {
    try {
      const raw = localStorage.getItem("themeOverride");
      if (raw) {
        const data = JSON.parse(raw);
        applyTheme({ ...data, radius: "16px" });
        return;
      }
    } catch {}
    if (themeFromDb) {
      applyTheme({ ...themeFromDb, radius: "16px" });
    } else {
      applyTheme(MICROSOFT_PRESET);
    }
  }, [themeFromDb]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      full_name: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    const result = await createLead({
      tenant_id: config.tenantId,
      full_name: data.full_name,
      email: data.email,
      phone: data.phone,
      message: data.message,
    });

    setIsSubmitting(false);

    if (result.success) {
      toast({
        title: 'Message sent!',
        description: 'We\'ll get back to you as soon as possible.',
      });
      form.reset();
    } else {
      toast({
        title: 'Error',
        description: result.error || 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header
        nav={headerFromDb?.nav?.map?.((n: any) => ({ to: n.href, label: n.label }))}
        cta={
          headerFromDb?.cta
            ? { href: headerFromDb.cta.href, label: headerFromDb.cta.label }
            : undefined
        }
        logoUrl={headerFromDb?.logoUrl}
        tenantName={data ? (headerFromDb?.brandName || settingsFromDb?.brandName || (DOMAIN === 'secure-texas.local' ? config.tenantName : undefined)) : undefined}
      />
      
      <main className="flex-1">
        {/* Hero Section with background */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img 
              src="/hero-tech-animated.jpg" 
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800/70 via-teal-900/70 to-slate-900/70" />
          
          <div className="container relative z-10">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl text-white">
                Get In Touch
              </h1>
              <p className="text-xl text-white/90 leading-relaxed">
                Ready to secure your business? Contact us for a free consultation.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-2 max-w-6xl mx-auto">
              {/* Contact Form */}
              <Card className="border-2 border-teal-500/20 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 hover:border-teal-500/30 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-2xl bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">Send us a message</CardTitle>
                  <CardDescription className="text-base">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                      <FormField
                        control={form.control}
                        name="full_name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base">Full Name</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your full name" 
                                {...field} 
                                className="h-11 border-2 focus:border-teal-500/50 transition-all duration-200 focus:scale-[1.02]"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base">Email</FormLabel>
                            <FormControl>
                              <Input 
                                type="email" 
                                placeholder="your.email@company.com" 
                                {...field} 
                                className="h-11 border-2 focus:border-teal-500/50 transition-all duration-200 focus:scale-[1.02]"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base">Phone</FormLabel>
                            <FormControl>
                              <Input 
                                type="tel" 
                                placeholder="Enter your phone number" 
                                {...field} 
                                className="h-11 border-2 focus:border-teal-500/50 transition-all duration-200 focus:scale-[1.02]"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base">Message</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell us about your IT needs..."
                                className="min-h-[140px] border-2 focus:border-teal-500/50 transition-colors resize-none"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        className="w-full h-12 text-base bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 transition-all duration-300" 
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-4">
                {/* Phone Card */}
                <Card className="border-2 border-teal-500/20 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 hover:border-teal-500/40 transition-all duration-300 hover:shadow-xl hover:scale-105">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 shadow-lg hover:shadow-teal-500/30 transition-shadow duration-300">
                        <Phone className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-lg mb-1">Phone</p>
                        <a href={`tel:${contactFromDb?.phone || config.phone}`} className="text-muted-foreground hover:text-teal-500 transition-colors text-lg">
                          {contactFromDb?.phone || config.phone}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Email Card */}
                <Card className="border-2 border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-pink-500/5 hover:border-purple-500/40 transition-all duration-300 hover:shadow-xl hover:scale-105">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg hover:shadow-purple-500/30 transition-shadow duration-300">
                        <Mail className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-lg mb-1">Email</p>
                        <a href={`mailto:${contactFromDb?.email || config.email}`} className="text-muted-foreground hover:text-purple-500 transition-colors text-lg break-all">
                          {contactFromDb?.email || config.email}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Address Card */}
                <Card className="border-2 border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-xl hover:scale-105">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 shadow-lg hover:shadow-cyan-500/30 transition-shadow duration-300">
                        <MapPin className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-lg mb-1">Address</p>
                        <p className="text-muted-foreground text-lg">{contactFromDb?.address || config.address}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Business Hours Card */}
                <Card className="border-2 border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-orange-500/5 hover:border-amber-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10">
                  <CardHeader>
                    <CardTitle className="text-xl bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">Business Hours</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Monday - Friday</span>
                      <span className="text-muted-foreground">{contactFromDb?.businessHours?.weekdays || '8:00 AM - 6:00 PM'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Saturday</span>
                      <span className="text-muted-foreground">{contactFromDb?.businessHours?.saturday || '9:00 AM - 2:00 PM'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Sunday</span>
                      <span className="text-muted-foreground">{contactFromDb?.businessHours?.sunday || 'Closed'}</span>
                    </div>
                    <p className="mt-4 pt-4 border-t border-amber-500/20 text-sm font-medium text-amber-600">
                      {contactFromDb?.businessHours?.emergency || 'Emergency support available 24/7'}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        text={footerFromDb?.text}
        quickLinks={footerFromDb?.quickLinks}
        legalLinks={footerFromDb?.legalLinks}
        contact={footerFromDb?.contact}
        social={footerFromDb?.social}
      />
    </div>
  );
};

export default Contact;
