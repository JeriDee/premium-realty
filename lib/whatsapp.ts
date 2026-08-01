/**
 * Build a WhatsApp click-to-chat link.
 *
 * `number` must be in international format without the "+" or spaces,
 * e.g. "2348000000000". See `whatsappNumber` in /data/site.ts.
 */
export function buildWhatsAppLink(
  number: string,
  message: string = "Hello, I would like to enquire about a property."
): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
