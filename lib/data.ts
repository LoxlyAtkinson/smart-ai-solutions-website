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

// Service image mapping for consolidated cards
export const SERVICE_IMAGES: Record<string, { url: string; alt: string }> = {
  'ai-developer-rental': {
    url: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&w=800&q=80',
    alt: 'AI Developer working on code'
  },
  'ai-team-enablement': {
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&w=800&q=80',
    alt: 'Team collaboration and AI training'
  },
  'ai-chatbots-assistants': {
    url: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&w=800&q=80',
    alt: 'AI Chatbot customer service'
  },
  'process-automation': {
    url: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?ixlib=rb-4.0.3&w=800&q=80',
    alt: 'Business process automation'
  },
  'predictive-analytics': {
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&w=800&q=80',
    alt: 'Data analytics dashboard'
  },
  'crm-sales-automation': {
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&w=800&q=80',
    alt: 'CRM and sales dashboard'
  },
  'whatsapp-business-automation': {
    url: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?ixlib=rb-4.0.3&w=800&q=80',
    alt: 'WhatsApp business messaging'
  },
  'ai-integration-services': {
    url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&w=800&q=80',
    alt: 'System integration and APIs'
  },
  'data-analytics-reporting': {
    url: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?ixlib=rb-4.0.3&w=800&q=80',
    alt: 'Data analytics and reporting'
  },
  'operations-logistics-ai': {
    url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&w=800&q=80',
    alt: 'Logistics and operations'
  }
};

// Consolidated service type for featured section
export interface ConsolidatedService {
  serviceSlug: string;
  serviceName: string;
  shortDescription: string;
  locations: string[];
  priceRangeMin: string;
  priceRangeMax: string;
  image: { url: string; alt: string };
  pageCount: number;
}

// Get consolidated services (grouped by service type)
export function getConsolidatedServices(): ConsolidatedService[] {
  const pages = getAllServicePages();
  const grouped: Record<string, ServicePage[]> = {};

  // Group by service slug
  pages.forEach(page => {
    if (!grouped[page.serviceSlug]) {
      grouped[page.serviceSlug] = [];
    }
    grouped[page.serviceSlug].push(page);
  });

  // Convert to consolidated format
  return Object.entries(grouped).map(([slug, servicePages]) => {
    // Extract all prices to find min/max
    const prices: number[] = [];
    servicePages.forEach(p => {
      if (p.priceRange) {
        const matches = p.priceRange.match(/R[\d,]+/g);
        if (matches) {
          matches.forEach(m => {
            const num = parseInt(m.replace(/[R,]/g, ''));
            if (!isNaN(num)) prices.push(num);
          });
        }
      }
    });

    const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
    const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;

    const firstPage = servicePages[0];
    const locations = [...new Set(servicePages.map(p => p.location))];

    return {
      serviceSlug: slug,
      serviceName: firstPage.service,
      shortDescription: firstPage.shortDescription,
      locations,
      priceRangeMin: minPrice > 0 ? `R${minPrice.toLocaleString()}` : 'Contact us',
      priceRangeMax: maxPrice > 0 ? `R${maxPrice.toLocaleString()}` : '',
      image: SERVICE_IMAGES[slug] || {
        url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&w=800&q=80',
        alt: firstPage.service
      },
      pageCount: servicePages.length
    };
  });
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
