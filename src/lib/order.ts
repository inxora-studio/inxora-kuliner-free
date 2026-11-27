import { getWhatsAppUrl } from "./contact.ts";

export function getOrderUrl(
  contact: { demo: boolean; whatsapp: string },
  message: string,
): string | null {
  if (contact.demo) return null;
  return getWhatsAppUrl(contact.whatsapp, message);
}

export function getOrderMessage(
  businessName: string,
  itemName?: string,
): string {
  return itemName
    ? `Halo ${businessName}, saya ingin memesan ${itemName}. Apakah masih tersedia?`
    : `Halo ${businessName}, saya ingin bertanya tentang menu dan pemesanan hari ini.`;
}
