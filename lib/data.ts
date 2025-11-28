import fs from 'fs';
import path from 'path';

// Re-export static constants for server components
export { SERVICES, KEY_LOCATIONS } from './constants';

// Types
export interface ServicePage {
  id: string;
  service: string;
  serviceSlug: string;
  location: string;
  locationSlug: string;
  serviceNiche: string;
  province?: string;
  pageTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  description: string;
  shortDescription: string;
  benefits: Array<{ title: string; description: string; icon?: string }>;
  priceRange?: string;
  qualifications?: string[];
  yearsExperience?: number;
  guarantees?: string[];
  clientResults?: Array<{ metric: string; description: string }>;
  images?: {
    heroImage?: { url: string; alt: string; caption?: string };
    gallery?: Array<{ url: string; alt: string; caption?: string }>;
  };
  faq?: Array<{ question: string; answer: string }>;
  ctaPhone?: string;
  ctaEmail?: string;
  ctaPrimary?: string;
  structuredData?: any;
}

export interface Location {
  id: string;
  name: string;
  type: string;
  province: string;
  region: string;
  population?: number;
  businessHub?: boolean;
  description?: string;
}

export interface BusinessProfile {
  businessName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  about?: any;
  services?: any[];
  stats?: any;
}

// Get all service pages
export function getAllServicePages(): ServicePage[] {
  const dataDir = path.join(process.cwd(), 'public', 'data');
  const files = fs.readdirSync(dataDir).filter(f =>
    f.endsWith('.json') &&
    !['locations.json', 'service-schema-template.json', 'business-profile.json'].includes(f)
  );

  return files.map(file => {
    const content = fs.readFileSync(path.join(dataDir, file), 'utf-8');
    const data = JSON.parse(content);
    // Use filename as ID to ensure it's always a string
    const fileId = file.replace('.json', '');
    return { ...data, id: fileId } as ServicePage;
  });
}

// Get single service page by ID
export function getServicePage(id: string): ServicePage | null {
  try {
    const filePath = path.join(process.cwd(), 'public', 'data', `${id}.json`);
    const content = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(content);
    // Use filename as ID to ensure it's always a string
    return { ...data, id } as ServicePage;
  } catch {
    return null;
  }
}

// Get all unique services
export function getAllServices(): string[] {
  const pages = getAllServicePages();
  const services = new Set<string>();
  pages.forEach(p => services.add(p.serviceSlug));
  return Array.from(services);
}

// Get all unique locations from service pages
export function getAllServiceLocations(): string[] {
  const pages = getAllServicePages();
  const locations = new Set<string>();
  pages.forEach(p => locations.add(p.locationSlug));
  return Array.from(locations);
}

// Get pages by service
export function getPagesByService(serviceSlug: string): ServicePage[] {
  const pages = getAllServicePages();
  return pages.filter(p => p.serviceSlug === serviceSlug);
}

// Get pages by location
export function getPagesByLocation(locationSlug: string): ServicePage[] {
  const pages = getAllServicePages();
  return pages.filter(p => p.locationSlug === locationSlug);
}

// Get all locations from locations.json
export function getAllLocations(): Location[] {
  try {
    const filePath = path.join(process.cwd(), 'public', 'data', 'locations.json');
    const content = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(content);
    return data.locations || [];
  } catch {
    return [];
  }
}

// Get business profile
export function getBusinessProfile(): BusinessProfile {
  const defaults: BusinessProfile = {
    businessName: 'Smart AI Solutions',
    tagline: 'Transform your business with AI-powered developers',
    phone: '+27 72 283 1551',
    email: 'loxly@smartaisolutions.co.za',
    address: '53 Olinia Crescent, Rouxville, Kuilsriver, Cape Town'
  };

  try {
    const filePath = path.join(process.cwd(), 'public', 'data', 'business-profile.json');
    const content = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(content);

    // Extract contact info from nested structure
    const contact = data.contact || {};
    const addressObj = contact.address || {};
    const addressStr = addressObj.full || addressObj.street
      ? `${addressObj.street || ''}, ${addressObj.suburb || ''}, ${addressObj.city || ''}`.replace(/^, |, $/g, '')
      : defaults.address;

    return {
      businessName: data.businessName || defaults.businessName,
      tagline: data.tagline || defaults.tagline,
      phone: contact.phone || defaults.phone,
      email: contact.email || defaults.email,
      address: addressStr,
      about: data.about,
      services: data.services,
      stats: data.stats
    };
  } catch {
    return defaults;
  }
}
