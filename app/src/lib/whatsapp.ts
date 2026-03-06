/**
 * WhatsApp Integration Utilities for NexaGrow Pakistan
 * Formats and generates WhatsApp click-to-chat links with pre-filled messages
 */

export interface AuditRequestData {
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

export const WHATSAPP_NUMBER = "923431293252";

/**
 * Formats a phone number to ensure it has the +92 prefix
 */
export function formatPakistanNumber(phone: string): string {
  // Remove any non-digit characters
  const digits = phone.replace(/\D/g, "");
  
  // If starts with 0, replace with 92
  if (digits.startsWith("0")) {
    return "92" + digits.slice(1);
  }
  
  // If doesn't start with 92, add it
  if (!digits.startsWith("92")) {
    return "92" + digits;
  }
  
  return digits;
}

/**
 * Validates a Pakistan phone number
 */
export function validatePakistanNumber(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  // Pakistan numbers are 11 digits (with 0) or 12 digits (with 92)
  const validLength = digits.length === 11 || digits.length === 12;
  const validStart = digits.startsWith("0") || digits.startsWith("92") || digits.startsWith("3");
  return validLength && validStart;
}

/**
 * Generates a pre-filled WhatsApp message for free audit request
 */
export function generateAuditMessage(data: AuditRequestData): string {
  const challengesText = data.challenges.join(", ");
  
  return encodeURIComponent(
    `🚀 *Free Audit Request - NexaGrow Pakistan*\n\n` +
    `*Business:* ${data.businessName}\n` +
    `*Owner:* ${data.ownerName}\n` +
    `*Phone:* ${data.phone}\n` +
    `*City:* ${data.city}\n` +
    `*Industry:* ${data.industry}\n` +
    `*Monthly Budget:* ${data.budget}\n` +
    `*Challenges:* ${challengesText}\n` +
    `*Preferred Language:* ${data.language}\n` +
    `*Best Time to Contact:* ${data.preferredTime}\n\n` +
    `Looking forward to growing my business with AI-powered marketing! 🇵🇰`
  );
}

/**
 * Generates a simple WhatsApp inquiry message
 */
export function generateInquiryMessage(businessName?: string, industry?: string, city?: string): string {
  return encodeURIComponent(
    `Hi NexaGrow Pakistan! 👋\n\n` +
    `I'd like to learn more about your digital marketing services.\n\n` +
    (businessName ? `*Business:* ${businessName}\n` : "") +
    (industry ? `*Industry:* ${industry}\n` : "") +
    (city ? `*City:* ${city}\n\n` : "\n") +
    `Please share more information about your packages. Thank you! 🇵🇰`
  );
}

/**
 * Creates a WhatsApp click-to-chat URL
 */
export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

/**
 * Opens WhatsApp with pre-filled audit request
 */
export function openWhatsAppAudit(data: AuditRequestData): void {
  const message = generateAuditMessage(data);
  const url = createWhatsAppUrl(message);
  window.open(url, "_blank");
}

/**
 * Opens WhatsApp with general inquiry
 */
export function openWhatsAppInquiry(businessName?: string, industry?: string, city?: string): void {
  const message = generateInquiryMessage(businessName, industry, city);
  const url = createWhatsAppUrl(message);
  window.open(url, "_blank");
}

/**
 * Opens WhatsApp directly with phone number only
 */
export function openWhatsAppDirect(): void {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
}
