// [PLACEHOLDER] Replace with Rinen's official social media URLs and WhatsApp number
export const socialConfig = {
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210", // Placeholder
  whatsappDefaultMessage:
    "Hello Rinen Atelier, I would like to enquire about your linen collection.",
  whatsappBulkMessage:
    "Hello Rinen Atelier, I would like to request a bulk/hospitality quote.",
  instagram: "https://instagram.com/rinen.atelier.placeholder",
  facebook: "https://facebook.com/rinen.atelier.placeholder",
  pinterest: "https://pinterest.com/rinenatelierplaceholder",
  linkedin: "https://linkedin.com/company/rinen-atelier-placeholder",
};

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(
    customMessage || socialConfig.whatsappDefaultMessage
  );
  return `https://wa.me/${socialConfig.whatsappNumber}?text=${msg}`;
}
