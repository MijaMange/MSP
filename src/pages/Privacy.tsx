import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { config } from '@/config';

const Privacy = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container py-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="mb-8 text-4xl font-bold">Privacy Policy</h1>
            
            <div className="prose prose-slate max-w-none space-y-6">
              <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
              
              <section>
                <h2 className="mb-4 text-2xl font-semibold">Introduction</h2>
                <p className="text-muted-foreground">
                  {config.tenantName} ("we", "our", or "us") respects your privacy and is committed to protecting your personal data. 
                  This privacy policy explains how we collect, use, and safeguard your information when you visit our website or use our services.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold">Information We Collect</h2>
                <p className="text-muted-foreground">We may collect the following types of information:</p>
                <ul className="ml-6 list-disc space-y-2 text-muted-foreground">
                  <li>Contact information (name, email, phone number)</li>
                  <li>Business information (company name, industry)</li>
                  <li>Technical data (IP address, browser type, device information)</li>
                  <li>Usage data (how you interact with our website)</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold">How We Use Your Information</h2>
                <p className="text-muted-foreground">We use your information to:</p>
                <ul className="ml-6 list-disc space-y-2 text-muted-foreground">
                  <li>Provide and improve our services</li>
                  <li>Respond to your inquiries and requests</li>
                  <li>Send marketing communications (with your consent)</li>
                  <li>Ensure security and prevent fraud</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold">Data Security</h2>
                <p className="text-muted-foreground">
                  We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, 
                  alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold">Your Rights</h2>
                <p className="text-muted-foreground">You have the right to:</p>
                <ul className="ml-6 list-disc space-y-2 text-muted-foreground">
                  <li>Access your personal data</li>
                  <li>Correct inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Object to processing of your data</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold">Contact Us</h2>
                <p className="text-muted-foreground">
                  If you have any questions about this privacy policy, please contact us at:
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

export default Privacy;
