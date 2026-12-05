export function normalizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/[^0-9]/g, '');
  return digits || '233557013291';
}

export function buildGeneralBookingUrl(whatsappNumber: string, businessName: string): string {
  const num = normalizeWhatsappNumber(whatsappNumber);
  const msg = `Hello ${businessName}, I would like to book an appointment. Please let me know your available times.`;
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}

export function buildServiceBookingUrl(
  whatsappNumber: string,
  businessName: string,
  serviceName: string
): string {
  const num = normalizeWhatsappNumber(whatsappNumber);
  const msg = `Hello ${businessName}, I would like to book the ${serviceName} service. My preferred date is [Date], my preferred time is [Insert Time], and my name is [Insert Customer Name].`;
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}

export function buildEnquiryUrl(
  whatsappNumber: string,
  businessName: string,
  fullName: string,
  phoneNumber: string,
  message: string
): string {
  const num = normalizeWhatsappNumber(whatsappNumber);
  const msg = `Hello ${businessName}, I have an enquiry.\n\nName: ${fullName.trim()}\nPhone: ${phoneNumber.trim()}\nMessage: ${message.trim()}`;
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}

export function formatGhs(amount: number): string {
  const formatted = Number.isInteger(amount) ? amount.toString() : amount.toFixed(2);
  return `GH₵ ${formatted}`;
}

export function formatTelHref(phone: string): string {
  const cleaned = phone.replace(/[^0-9+]/g, '');
  return `tel:${cleaned || '+233557013291'}`;
}

export function buildGoogleMapsDirectionsUrl(
  lat: number,
  lng: number,
  address: string,
  hasExactAddress: boolean
): string {
  const destination = hasExactAddress && address.trim()
    ? encodeURIComponent(address.trim())
    : `${lat},${lng}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}
