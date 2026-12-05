import {
  BarberProfile,
  BarberService,
  GalleryItem,
  SiteConfig,
  Testimonial,
} from '../types/barbershop';

export const HERO_IMAGE_URL = '/src/assets/images/hero_barber_cut_1794934504591.jpg';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  businessName: 'Savannah Sharp Barbershop',
  locationSummary: 'Tamale, Northern Region, Ghana',
  address: 'Tamale Central, Northern Region, Ghana',
  phone: '+233 55 701 3291',
  whatsappNumber: '233557013291',
  email: 'selasikomla514@gmail.com',
  weekdayHours: 'Monday – Saturday: 8:00 AM – 8:00 PM',
  sundayHours: 'Sunday: 4:00 PM – 8:00 PM',
  aboutIntro:
    'Located in the heart of Tamale, our barbershop is built on sharp craftsmanship, strict hygiene, and respect for your time. Whether you need a crisp regular cut before work, a seamless skin fade for the weekend, or detailed beard shaping, our barbers take pride in making sure you leave the chair looking confident and well-groomed.',
  missionStatement:
    'Our mission is to deliver clean, consistent, and modern grooming in a welcoming Tamale barbershop where every client walks out looking their sharpest.',
  mapLat: 9.4034,
  mapLng: -0.8424,
  hasExactAddress: true,
  instagramUrl: 'https://www.instagram.com/savannahsharpbarbershop/',
  facebookUrl: 'https://www.facebook.com/savannahsharpbarbershop/',
  tiktokUrl: 'https://www.tiktok.com/@savannahsharpbarbershop',
};

export const DEFAULT_SERVICES: BarberService[] = [
  {
    id: 'service-regular-cut',
    name: 'Haircut – Regular Cut',
    description: 'A clean, professional haircut tailored to your preferred style and hairline.',
    priceGhs: 40,
    imageUrl: '/src/assets/images/service_regular_cut_1794934504426.jpg',
    visible: true,
    isPopular: true,
    sortOrder: 1,
  },
  {
    id: 'service-haircut-beard',
    name: 'Haircut + Beard Trim',
    description: 'Precision fade or classic cut paired with a sculpted, razor-lined beard trim.',
    priceGhs: 60,
    imageUrl: '/src/assets/images/service_haircut_beard_1794934506717.jpg',
    visible: true,
    isPopular: true,
    sortOrder: 2,
  },
  {
    id: 'service-beard-trim',
    name: 'Beard Trim / Shaping Only',
    description: 'Detailed beard shaping, crisp cheek and neck lines, and soothing finish.',
    priceGhs: 25,
    imageUrl: '/src/assets/images/service_beard_trim_1794934507047.jpg',
    visible: true,
    isPopular: false,
    sortOrder: 3,
  },
  {
    id: 'service-kids-cut',
    name: 'Kids Haircut',
    description: 'Patient, gentle, and neat haircuts for young boys in a comfortable chair.',
    priceGhs: 30,
    imageUrl: '/src/assets/images/service_kids_cut_1794934507194.jpg',
    visible: true,
    isPopular: false,
    sortOrder: 4,
  },
  {
    id: 'service-haircut-dye',
    name: 'Haircut + Dye / Colour',
    description: 'Sharp haircut finished with rich, natural black hair enhancement and clean contour.',
    priceGhs: 80,
    imageUrl: '/src/assets/images/service_haircut_dye_1794934506926.jpg',
    visible: true,
    isPopular: true,
    sortOrder: 5,
  },
  {
    id: 'service-home-service',
    name: 'Home Service (On Request)',
    description: 'Sanitized mobile barbering brought directly to your home or office in Tamale.',
    priceGhs: 120,
    imageUrl: '/src/assets/images/service_home_service_1794934508260.jpg',
    visible: true,
    isPopular: false,
    sortOrder: 6,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gallery-skin-fade',
    title: 'High Skin Fade & Texture',
    category: 'Skin Fades',
    imageUrl: '/src/assets/images/gallery_skin_fade_1794934510995.jpg',
    sortOrder: 1,
  },
  {
    id: 'gallery-hairline-design',
    title: 'Precision Hairline & Part',
    category: 'Hairline Designs',
    imageUrl: '/src/assets/images/gallery_hairline_design_1794934510493.jpg',
    sortOrder: 2,
  },
  {
    id: 'gallery-taper-cut',
    title: 'Clean Low Taper Finish',
    category: 'Taper Cuts',
    imageUrl: '/src/assets/images/gallery_taper_cut_1794934510769.jpg',
    sortOrder: 3,
  },
  {
    id: 'gallery-beard-grooming',
    title: 'Sculpted Beard Grooming',
    category: 'Beard Trims',
    imageUrl: '/src/assets/images/gallery_beard_grooming_1794934512596.jpg',
    sortOrder: 4,
  },
  {
    id: 'gallery-barber-action',
    title: 'Precision Clipper Blend',
    category: 'Barbering in Progress',
    imageUrl: '/src/assets/images/gallery_barber_action_1794934513012.jpg',
    sortOrder: 5,
  },
  {
    id: 'gallery-shop-interior',
    title: 'Clean Modern Studio Chairs',
    category: 'Barbershop Interior',
    imageUrl: '/src/assets/images/gallery_shop_interior_1794934511848.jpg',
    sortOrder: 6,
  },
];

export const DEFAULT_BARBERS: BarberProfile[] = [
  {
    id: 'barber-1',
    name: 'Abdul-Rashid Mahama',
    specialty: 'Skin Fades & Modern Haircuts',
    bio: 'Over seven years behind the chair crafting seamless skin fades, crisp line-ups, and modern cuts tailored to head shape.',
    imageUrl: '/src/assets/images/barber_1_portrait_1794934508460.jpg',
    sortOrder: 1,
  },
  {
    id: 'barber-2',
    name: 'Yakubu Ibrahim',
    specialty: 'Beard Grooming & Shaping',
    bio: 'Specialist in balanced beard sculpting, razor edge detailing, and classic scissor work for a neat, executive finish.',
    imageUrl: '/src/assets/images/barber_2_portrait_1794934508431.jpg',
    sortOrder: 2,
  },
  {
    id: 'barber-3',
    name: 'Iddrisu Alhassan',
    specialty: 'Taper Cuts & Precision Styling',
    bio: 'Known across Tamale for patient kids cuts, clean low tapers, and natural dye enhancements with spotless tool hygiene.',
    imageUrl: '/src/assets/images/barber_3_portrait_1794934509955.jpg',
    sortOrder: 3,
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'testimonial-1',
    customerName: 'Fuseini Baba',
    reviewText:
      'Cleanest fade I have had in Tamale. I messaged on WhatsApp before leaving work and sat in the chair right on time.',
    rating: 5,
    sortOrder: 1,
  },
  {
    id: 'testimonial-2',
    customerName: 'Sulemana Issahaku',
    reviewText:
      'Very hygienic tools, calm atmosphere, and my beard line-up always comes out sharp without any skin irritation.',
    rating: 5,
    sortOrder: 2,
  },
  {
    id: 'testimonial-3',
    customerName: 'Mohammed Awal',
    reviewText:
      'Booked a home service cut for my son and myself before Eid. Professional, punctual, and well worth the price.',
    rating: 5,
    sortOrder: 3,
  },
];
