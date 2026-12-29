/**
 * Builds a prefilled WhatsApp chat URL without storing any user data.
 * Returns null if a valid WhatsApp phone number has not yet been configured.
 */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string | null {
  const digitsOnly = phoneNumber.replace(/\D/g, '');
  if (!digitsOnly) {
    return null;
  }

  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${digitsOnly}?text=${encodedMessage}`;
}
