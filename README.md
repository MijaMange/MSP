# MSP Website Template

A production-ready, customizable website template for Managed Service Providers (MSPs) built with React + Vite + React Router.

## Project info

**URL**: https://lovable.dev/projects/e1c371cc-3603-4375-8560-3b8ce977ee1b

## Features

- ✨ Modern, professional design optimized for IT/cybersecurity businesses
- 🎨 Fully customizable via single configuration file
- 📱 Responsive design that works on all devices
- ♿ Accessible (WCAG compliant)
- 🗄️ Supabase integration with automatic fallback to mock data
- 📧 Contact form with lead capture
- 🔒 Privacy & Terms pages included
- 🚀 Fast and optimized with Vite

## Pages

- **Home** - Hero, featured services, partner logos, testimonials, CTA
- **Services** - Filterable service catalog
- **Contact** - Contact form with business hours and info
- **Privacy Policy** - Privacy policy template
- **Terms of Service** - Terms template

## Customization

### Configuration

Edit `src/config.ts` to customize your MSP site:

```typescript
export const config = {
  tenantId: 'your-msp-id',
  tenantName: 'Your MSP Name',
  tagline: 'Your tagline',
  primaryColor: 'hsl(210, 100%, 45%)', // Your brand color
  logoUrl: '/your-logo.png',
  phone: '+1 (555) 123-4567',
  email: 'contact@yourmsp.com',
  address: 'Your business address',
  ctaText: 'Your CTA text',
  ctaUrl: '/contact',
  // ... more options
};
```

### Supabase Setup (Optional)

The site works out-of-the-box with mock data. To connect Supabase:

1. Create a Supabase project at [supabase.com](https://supabase.com)

2. Create the following tables in your Supabase database:

```sql
-- Services table
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id TEXT NOT NULL,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  sort INT NOT NULL DEFAULT 0
);

-- Testimonials table
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id TEXT NOT NULL,
  author TEXT NOT NULL,
  role TEXT NOT NULL,
  quote TEXT NOT NULL,
  avatar_url TEXT
);

-- Leads table
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

3. Set environment variables:

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

**Note**: If Supabase is not connected, the site automatically uses mock data for preview/development.

## Development

### How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/e1c371cc-3603-4375-8560-3b8ce977ee1b) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

### Creating Multiple MSP Sites

To create multiple MSP sites from this template:

1. **Option A: Duplicate in Lovable**
   - Open your project in Lovable
   - Click Settings → "Remix this project"
   - Customize `config.ts` for the new MSP

2. **Option B: Clone Repository**
   - Clone this repo for each MSP
   - Update `config.ts` with new MSP details
   - Deploy separately

## Deployment

### Via Lovable

Simply open [Lovable](https://lovable.dev/projects/e1c371cc-3603-4375-8560-3b8ce977ee1b) and click **Share → Publish**.

### Custom Domain

You can connect a custom domain! Navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

## Technologies

- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Supabase** - Backend (optional)
- **TypeScript** - Type safety

## Support

For questions or issues:
- Visit [Lovable Docs](https://docs.lovable.dev)
- Join [Lovable Discord](https://discord.com/channels/1119885301872070706/1280461670979993613)

## License

This template is provided as-is for use in your MSP business.
