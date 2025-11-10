// src/components/SiteNotFound.tsx
import { Header } from './Header';
import { Footer } from './Footer';
import { Button } from './ui/button';
import { AlertCircle } from 'lucide-react';

export function SiteNotFound({ domain }: { domain: string }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center bg-muted/30">
        <div className="container max-w-2xl text-center space-y-6 py-16">
          <AlertCircle className="mx-auto h-16 w-16 text-muted-foreground" />
          
          <h1 className="text-4xl font-bold tracking-tight">
            Site Not Configured
          </h1>
          
          <p className="text-lg text-muted-foreground">
            No site is configured for domain: <code className="px-2 py-1 bg-muted rounded font-mono text-sm">{domain}</code>
          </p>
          
          <div className="space-y-3 text-left max-w-md mx-auto bg-card border rounded-lg p-6">
            <h2 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
              Setup Instructions
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Add your domain to the <code className="px-1 bg-muted rounded">sites</code> table in Supabase</li>
              <li>Create entries for your site with <code className="px-1 bg-muted rounded">kind='settings'</code>, <code className="px-1 bg-muted rounded">kind='header'</code>, etc.</li>
              <li>Refresh this page</li>
            </ol>
          </div>
          
          <div className="pt-4">
            <Button asChild>
              <a href="https://docs.lovable.dev" target="_blank" rel="noopener noreferrer">
                View Documentation
              </a>
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
