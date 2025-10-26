import { supabase, isSupabaseConnected } from './supabase';
import { mockServices, mockTestimonials } from './mockData';

export interface Service {
  id: string;
  tenant_id: string;
  category: string;
  title: string;
  description: string;
  icon: string;
  sort: number;
}

export interface Testimonial {
  id: string;
  tenant_id: string;
  author: string;
  role: string;
  quote: string;
  avatar_url: string;
}

export interface Lead {
  tenant_id: string;
  full_name: string;
  email: string;
  phone: string;
  message: string;
}

export async function getServices(tenantId: string): Promise<Service[]> {
  if (!isSupabaseConnected) {
    return mockServices;
  }

  try {
    const { data, error } = await supabase!
      .from('services')
      .select('*')
      .eq('tenant_id', tenantId)
      .order('sort', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.warn('Failed to fetch services from Supabase, using mock data:', error);
    return mockServices;
  }
}

export async function getTestimonials(tenantId: string): Promise<Testimonial[]> {
  if (!isSupabaseConnected) {
    return mockTestimonials;
  }

  try {
    const { data, error } = await supabase!
      .from('testimonials')
      .select('*')
      .eq('tenant_id', tenantId);

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.warn('Failed to fetch testimonials from Supabase, using mock data:', error);
    return mockTestimonials;
  }
}

export async function createLead(lead: Lead): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConnected) {
    console.log('Mock: Lead created', lead);
    return { success: true };
  }

  try {
    const { error } = await supabase!
      .from('leads')
      .insert([{ ...lead, created_at: new Date().toISOString() }]);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Failed to create lead:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to submit contact form' 
    };
  }
}
