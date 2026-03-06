/**
 * TypeScript Type Definitions for NexaGrow Pakistan
 */

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  price: string;
  popular: boolean;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  notIncluded: string[];
  popular: boolean;
  cta: string;
}

export interface CaseStudy {
  id: number;
  business: string;
  location: string;
  industry: string;
  icon: string;
  challenge: string;
  solution: string;
  results: string[];
  color: string;
}

export interface Testimonial {
  id: number;
  business: string;
  owner: string;
  location: string;
  industry: string;
  rating: number;
  quote: string;
  result: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface CityData {
  provinces: {
    name: string;
    cities: string[];
  }[];
  tier1: string[];
  tier2: string[];
  allCities: string[];
}

export interface CompanyData {
  name: string;
  tagline: string;
  mission: string;
  vision: string;
  founder: {
    name: string;
    title: string;
    background: string;
    location: string;
    philosophy: string;
    bio: string;
    social: {
      instagram: string;
      github: string;
      linkedin: string;
    };
  };
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
  };
  trustBadges: string[];
  paymentMethods: {
    name: string;
    icon: string;
  }[];
}

export interface AuditFormData {
  businessName: string;
  ownerName: string;
  phone: string;
  city: string;
  industry: string;
  budget: string;
  challenges: string[];
  language: string;
  preferredTime: string;
}
