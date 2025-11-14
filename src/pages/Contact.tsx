import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Helmet } from 'react-helmet';
import Map, { Marker } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { createLead } from '@/lib/db';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useSiteContent } from '@/lib/site-content';

const formSchema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof formSchema>;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mapboxToken, setMapboxToken] = useState<string>('');
  const { data } = useSiteContent();

  const brandName = data.content?.site?.brand_name || data.content?.header?.brandName || 'Denver Infra';
  const contactInfo = (data.content as any)?.contact || {};
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      full_name: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  const onSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    
    const result = await createLead({
      tenant_id: data.site?.id || '',
      full_name: formData.full_name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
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
      <Helmet>
        <title>Contact Us | {brandName}</title>
        <meta name="description" content={`Get in touch with ${brandName} for expert IT solutions and support`} />
      </Helmet>

      <Header />
      
      <main className="flex-1 relative">
        {/* Full Page Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-teal-900 to-slate-800 opacity-95" />
        <div className="absolute inset-0 bg-cover bg-center opacity-15" 
             style={{ backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80')` }} 
        />

        {/* Hero Section */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          <div className="container relative z-10">
            <div className="mx-auto max-w-4xl text-left">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-tight mb-8">
                Get in <span className="font-bold">Touch</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-2xl">
                Ready to transform your business? Contact us for a free consultation.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form and Info */}
        <section className="relative py-16">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-2 max-w-6xl mx-auto">
              {/* Contact Form */}
              <Card className="border border-white/20 bg-background/5 backdrop-blur-md shadow-2xl transition-all duration-300 hover:translate-y-[-8px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <CardHeader>
                  <CardTitle className="text-2xl text-white">Send us a message</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="full_name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/90">Full Name</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="John Doe" 
                                {...field} 
                                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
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
                            <FormLabel className="text-white/90">Email</FormLabel>
                            <FormControl>
                              <Input 
                                type="email" 
                                placeholder="john@example.com" 
                                {...field} 
                                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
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
                            <FormLabel className="text-white/90">Phone</FormLabel>
                            <FormControl>
                              <Input 
                                type="tel" 
                                placeholder="+1 (555) 123-4567" 
                                {...field} 
                                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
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
                            <FormLabel className="text-white/90">Message</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Tell us about your needs..." 
                                className="min-h-[120px] bg-white/10 border-white/20 text-white placeholder:text-white/50" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        className="w-full" 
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
                {contactInfo.phone && (
                  <Card className="border border-white/20 bg-background/5 backdrop-blur-md shadow-2xl transition-all duration-300 hover:translate-y-[-8px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-primary/20 backdrop-blur-sm">
                          <Phone className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-lg mb-1 text-white">Phone</p>
                          <a href={`tel:${contactInfo.phone}`} className="text-white/80 hover:text-white transition-colors">
                            {contactInfo.phone}
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {contactInfo.email && (
                  <Card className="border border-white/20 bg-background/5 backdrop-blur-md shadow-2xl transition-all duration-300 hover:translate-y-[-8px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-primary/20 backdrop-blur-sm">
                          <Mail className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-lg mb-1 text-white">Email</p>
                          <a href={`mailto:${contactInfo.email}`} className="text-white/80 hover:text-white transition-colors break-all">
                            {contactInfo.email}
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {contactInfo.address && (
                  <Card className="border border-white/20 bg-background/5 backdrop-blur-md shadow-2xl transition-all duration-300 hover:translate-y-[-8px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-primary/20 backdrop-blur-sm">
                          <MapPin className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-lg mb-1 text-white">Address</p>
                          <p className="text-white/80">{contactInfo.address}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Card className="border border-white/20 bg-background/5 backdrop-blur-md shadow-2xl transition-all duration-300 hover:translate-y-[-8px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Clock className="h-5 w-5" />
                      Business Hours
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-white/70">Monday - Friday</span>
                        <span className="font-medium text-white">9:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/70">Saturday</span>
                        <span className="font-medium text-white">10:00 AM - 4:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/70">Sunday</span>
                        <span className="font-medium text-white">Closed</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Google Maps Section */}
            {contactInfo.address && (
              <div className="max-w-6xl mx-auto mt-12">
                <Card className="border border-white/20 bg-background/5 backdrop-blur-md shadow-2xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="h-[400px] w-full">
                      {!mapboxToken ? (
                        <div className="h-full flex items-center justify-center bg-background/20">
                          <div className="text-center p-8 max-w-md">
                            <MapPin className="h-12 w-12 text-white/50 mx-auto mb-4" />
                            <p className="text-white/70 mb-4">Enter your Mapbox token to display the map</p>
                            <Input
                              type="text"
                              placeholder="pk.eyJ1..."
                              className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                              onChange={(e) => setMapboxToken(e.target.value)}
                            />
                            <p className="text-xs text-white/50 mt-2">
                              Get your token at{' '}
                              <a href="https://mapbox.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                                mapbox.com
                              </a>
                            </p>
                          </div>
                        </div>
                      ) : (
                        <Map
                          mapboxAccessToken={mapboxToken}
                          initialViewState={{
                            longitude: -104.9903,
                            latitude: 39.7392,
                            zoom: 14
                          }}
                          style={{ width: '100%', height: '100%' }}
                          mapStyle="mapbox://styles/mapbox/dark-v11"
                        >
                          <Marker longitude={-104.9903} latitude={39.7392} color="#14b8a6" />
                        </Map>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contact;
