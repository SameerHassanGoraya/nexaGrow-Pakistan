import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Scroll to element by ID with smooth behavior
 */
export function scrollToSection(sectionId: string): void {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Open WhatsApp with inquiry message
 */
export function openWhatsAppInquiry(businessName?: string, industry?: string, city?: string): void {
  const message = encodeURIComponent(
    `Hi NexaGrow Pakistan! 👋\n\n` +
    `I'd like to learn more about your digital marketing services.\n\n` +
    (businessName ? `*Business:* ${businessName}\n` : "") +
    (industry ? `*Industry:* ${industry}\n` : "") +
    (city ? `*City:* ${city}\n\n` : "\n") +
    `Please share more information about your packages. Thank you! 🇵🇰`
  );
  window.open(`https://wa.me/923431293252?text=${message}`, "_blank");
}

/**
 * Format currency in Pakistani Rupees
 */
export function formatPKR(amount: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Generate JSON-LD structured data for LocalBusiness
 */
export function generateLocalBusinessSchema(companyData: {
  name: string;
  description: string;
  email: string;
  phone: string;
  founder: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: companyData.name,
    description: companyData.description,
    url: "https://nexagrow.pk",
    email: companyData.email,
    telephone: companyData.phone,
    founder: {
      "@type": "Person",
      name: companyData.founder,
    },
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    priceRange: "$$",
    serviceType: [
      "Digital Marketing",
      "Social Media Management",
      "AI Chatbots",
      "WhatsApp Automation",
      "Google Ads",
      "Meta Ads",
    ],
  };
}
