// src/components/BlockRenderer.tsx
import React from 'react';

// 🧱 Importera dina blockkomponenter
import { Hero } from '@/components/Hero';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ServiceCard } from '@/components/ServiceCard';
import { CTASection } from '@/components/CTASection';
import { Testimonial } from '@/components/Testimonial';

// Du kan lägga till fler komponenter här efter behov
// t.ex. import Gallery from './Gallery';

// 🔗 Mappning: Supabase "kind" → React-komponent
const registry: Record<string, React.FC<any>> = {
  hero: Hero,
  header: Header,
  footer: Footer,
  service: ServiceCard,
  cta: CTASection,
  testimonial: Testimonial,
  services: ServiceCard,
};

type Block = {
  id?: string;
  kind: string;
  data: Record<string, any>;
};

interface Props {
  blocks: Block[];
}

export default function BlockRenderer({ blocks }: Props) {
  if (!blocks?.length) return null;

  return (
    <>
      {blocks.map((block) => {
        const Cmp = registry[block.kind];
        if (!Cmp) {
          console.warn(`⚠️ Ingen komponent registrerad för kind: ${block.kind}`);
          return null;
        }
        return <Cmp key={block.id || Math.random()} {...block.data} />;
      })}
    </>
  );
}
