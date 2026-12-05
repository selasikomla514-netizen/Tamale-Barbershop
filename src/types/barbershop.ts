export type PageRoute = '/' | '/about' | '/services' | '/gallery' | '/contact' | '/admin';

export interface SiteConfig {
  businessName: string;
  locationSummary: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  weekdayHours: string;
  sundayHours: string;
  aboutIntro: string;
  missionStatement: string;
  mapLat: number;
  mapLng: number;
  hasExactAddress: boolean;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
}

export interface BarberService {
  id: string;
  name: string;
  description: string;
  priceGhs: number;
  imageUrl: string;
  visible: boolean;
  isPopular: boolean;
  sortOrder: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  sortOrder: number;
}

export interface BarberProfile {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  imageUrl: string;
  sortOrder: number;
}

export interface Testimonial {
  id: string;
  customerName: string;
  reviewText: string;
  rating: number;
  sortOrder: number;
}
