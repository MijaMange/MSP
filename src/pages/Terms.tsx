import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { config } from '@/config';

const Terms = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container py-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="mb-8 text-4xl font-bold">Terms of Service</h1>
            
            <div className="prose prose-slate max-w-none space-y-6">
              <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
              
              <section>
                <h2 className="mb-4 text-2xl font-semibold">Agreement to Terms</h2>
                <p className="text-muted-foreground">
                  By accessing or using the services provided by {config.tenantName}, you agree to be bound by these Terms of Service. 
                  If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold">Services</h2>
                <p className="text-muted-foreground">
                  We provide managed IT services, cybersecurity solutions, and related technology services to businesses. 
                  The specific services and their terms will be outlined in individual service agreements.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold">User Responsibilities</h2>
                <p className="text-muted-foreground">You agree to:</p>
                <ul className="ml-6 list-disc space-y-2 text-muted-foreground">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the confidentiality of your account credentials</li>
                  <li>Comply with all applicable laws and regulations</li>
                  <li>Not misuse our services or interfere with their operation</li>
                  <li>Notify us immediately of any security breaches</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold">Intellectual Property</h2>
                <p className="text-muted-foreground">
                  All content, trademarks, and other intellectual property on our website and in our services remain the property of {config.tenantName}. 
                  You may not use, reproduce, or distribute our content without prior written permission.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold">Limitation of Liability</h2>
                <p className="text-muted-foreground">
                  To the fullest extent permitted by law, {config.tenantName} shall not be liable for any indirect, incidental, special, 
                  consequential, or punitive damages resulting from your use of or inability to use our services.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold">Changes to Terms</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify these terms at any time. We will notify you of any material changes by posting the new terms on our website. 
                  Your continued use of our services after such changes constitutes your acceptance of the new terms.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold">Contact Information</h2>
                <p className="text-muted-foreground">
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <p className="text-muted-foreground">
                  Email: <a href={`mailto:${config.email}`} className="text-primary hover:underline">{config.email}</a><br />
                  Phone: <a href={`tel:${config.phone}`} className="text-primary hover:underline">{config.phone}</a>
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
