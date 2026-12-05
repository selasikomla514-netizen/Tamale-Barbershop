import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_BARBERS,
  DEFAULT_GALLERY,
  DEFAULT_SERVICES,
  DEFAULT_SITE_CONFIG,
  DEFAULT_TESTIMONIALS,
} from '../data/defaults';
import {
  OWNER_ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../lib/firebase';
import {
  BarberProfile,
  BarberService,
  GalleryItem,
  SiteConfig,
  Testimonial,
} from '../types/barbershop';

interface ShopContextValue {
  siteConfig: SiteConfig;
  services: BarberService[];
  visibleServices: BarberService[];
  popularServices: BarberService[];
  gallery: GalleryItem[];
  barbers: BarberProfile[];
  testimonials: Testimonial[];
  user: User | null;
  authReady: boolean;
  isOwnerAdmin: boolean;
  isFirestoreSeeded: boolean;
  signInOwner: () => Promise<void>;
  signOutOwner: () => Promise<void>;
  seedDefaultsToFirestore: () => Promise<void>;
  saveSiteConfig: (config: SiteConfig) => Promise<void>;
  saveService: (service: BarberService) => Promise<void>;
  deleteService: (id: string) => Promise<void>;
  saveGalleryItem: (item: GalleryItem) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  saveBarber: (barber: BarberProfile) => Promise<void>;
  deleteBarber: (id: string) => Promise<void>;
  saveTestimonial: (testimonial: Testimonial) => Promise<void>;
  deleteTestimonial: (id: string) => Promise<void>;
}

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

function clampStr(val: string, max: number): string {
  return val.trim().slice(0, max);
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [services, setServices] = useState<BarberService[]>(DEFAULT_SERVICES);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [barbers, setBarbers] = useState<BarberProfile[]>(DEFAULT_BARBERS);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(DEFAULT_TESTIMONIALS);
  const [isFirestoreSeeded, setIsFirestoreSeeded] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const isOwnerAdmin = Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === OWNER_ADMIN_EMAIL.toLowerCase()
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Subscribe to site_config/main
  useEffect(() => {
    const ref = doc(db, 'site_config', 'main');
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setSiteConfig({
            businessName: data.businessName || DEFAULT_SITE_CONFIG.businessName,
            locationSummary: data.locationSummary || DEFAULT_SITE_CONFIG.locationSummary,
            address: data.address || DEFAULT_SITE_CONFIG.address,
            phone: data.phone || DEFAULT_SITE_CONFIG.phone,
            whatsappNumber: data.whatsappNumber || DEFAULT_SITE_CONFIG.whatsappNumber,
            email: data.email || DEFAULT_SITE_CONFIG.email,
            weekdayHours: data.weekdayHours || DEFAULT_SITE_CONFIG.weekdayHours,
            sundayHours: data.sundayHours || DEFAULT_SITE_CONFIG.sundayHours,
            aboutIntro: data.aboutIntro || DEFAULT_SITE_CONFIG.aboutIntro,
            missionStatement: data.missionStatement || DEFAULT_SITE_CONFIG.missionStatement,
            mapLat: typeof data.mapLat === 'number' ? data.mapLat : DEFAULT_SITE_CONFIG.mapLat,
            mapLng: typeof data.mapLng === 'number' ? data.mapLng : DEFAULT_SITE_CONFIG.mapLng,
            hasExactAddress: Boolean(data.hasExactAddress),
            instagramUrl: typeof data.instagramUrl === 'string' ? data.instagramUrl : '',
            facebookUrl: typeof data.facebookUrl === 'string' ? data.facebookUrl : '',
            tiktokUrl: typeof data.tiktokUrl === 'string' ? data.tiktokUrl : '',
          });
          setIsFirestoreSeeded(true);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'site_config/main');
      }
    );
    return () => unsub();
  }, []);

  // Subscribe to services (admin sees all; public sees visible == true)
  useEffect(() => {
    if (!authReady) return;
    const servicesRef = collection(db, 'services');
    const q = isOwnerAdmin ? servicesRef : query(servicesRef, where('visible', '==', true));

    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const loaded = snap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                name: String(data.name || ''),
                description: String(data.description || ''),
                priceGhs: Number(data.priceGhs ?? 0),
                imageUrl: String(data.imageUrl || ''),
                visible: Boolean(data.visible),
                isPopular: Boolean(data.isPopular),
                sortOrder: Number(data.sortOrder ?? 0),
              } as BarberService;
            })
            .sort((a, b) => a.sortOrder - b.sortOrder);
          setServices(loaded);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'services');
      }
    );
    return () => unsub();
  }, [authReady, isOwnerAdmin]);

  // Subscribe to gallery
  useEffect(() => {
    const q = query(collection(db, 'gallery'), where('sortOrder', '>=', 0));
    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const loaded = snap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                title: String(data.title || ''),
                category: String(data.category || ''),
                imageUrl: String(data.imageUrl || ''),
                sortOrder: Number(data.sortOrder ?? 0),
              } as GalleryItem;
            })
            .sort((a, b) => a.sortOrder - b.sortOrder);
          setGallery(loaded);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'gallery');
      }
    );
    return () => unsub();
  }, []);

  // Subscribe to barbers
  useEffect(() => {
    const q = query(collection(db, 'barbers'), where('sortOrder', '>=', 0));
    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const loaded = snap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                name: String(data.name || ''),
                specialty: String(data.specialty || ''),
                bio: String(data.bio || ''),
                imageUrl: String(data.imageUrl || ''),
                sortOrder: Number(data.sortOrder ?? 0),
              } as BarberProfile;
            })
            .sort((a, b) => a.sortOrder - b.sortOrder);
          setBarbers(loaded);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'barbers');
      }
    );
    return () => unsub();
  }, []);

  // Subscribe to testimonials
  useEffect(() => {
    const q = query(
      collection(db, 'testimonials'),
      where('rating', '>=', 1),
      where('rating', '<=', 5)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const loaded = snap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                customerName: String(data.customerName || ''),
                reviewText: String(data.reviewText || ''),
                rating: Number(data.rating ?? 5),
                sortOrder: Number(data.sortOrder ?? 0),
              } as Testimonial;
            })
            .sort((a, b) => a.sortOrder - b.sortOrder);
          setTestimonials(loaded);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'testimonials');
      }
    );
    return () => unsub();
  }, []);

  const signInOwner = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutOwner = useCallback(async () => {
    await signOut(auth);
  }, []);

  const sanitizeSiteConfigPayload = (cfg: SiteConfig) => {
    const digitsOnlyWhatsapp = cfg.whatsappNumber.replace(/[^0-9]/g, '') || '233557013291';
    return {
      businessName: clampStr(cfg.businessName || DEFAULT_SITE_CONFIG.businessName, 120),
      locationSummary: clampStr(cfg.locationSummary || DEFAULT_SITE_CONFIG.locationSummary, 120),
      address: clampStr(cfg.address || DEFAULT_SITE_CONFIG.address, 240),
      phone: clampStr(cfg.phone || DEFAULT_SITE_CONFIG.phone, 40),
      whatsappNumber: digitsOnlyWhatsapp.slice(0, 30),
      email: clampStr(cfg.email || DEFAULT_SITE_CONFIG.email, 160),
      weekdayHours: clampStr(cfg.weekdayHours || DEFAULT_SITE_CONFIG.weekdayHours, 120),
      sundayHours: clampStr(cfg.sundayHours || DEFAULT_SITE_CONFIG.sundayHours, 120),
      aboutIntro: clampStr(cfg.aboutIntro || DEFAULT_SITE_CONFIG.aboutIntro, 1200),
      missionStatement: clampStr(cfg.missionStatement || DEFAULT_SITE_CONFIG.missionStatement, 400),
      mapLat: Math.max(-90, Math.min(90, Number(cfg.mapLat) || 9.4034)),
      mapLng: Math.max(-180, Math.min(180, Number(cfg.mapLng) || -0.8424)),
      hasExactAddress: Boolean(cfg.hasExactAddress),
      instagramUrl: clampStr(cfg.instagramUrl || '', 300),
      facebookUrl: clampStr(cfg.facebookUrl || '', 300),
      tiktokUrl: clampStr(cfg.tiktokUrl || '', 300),
      updatedAt: serverTimestamp(),
    };
  };

  const seedDefaultsToFirestore = useCallback(async () => {
    if (!isOwnerAdmin) return;
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'site_config', 'main'), sanitizeSiteConfigPayload(siteConfig));

      services.forEach((svc, idx) => {
        batch.set(doc(db, 'services', svc.id), {
          name: clampStr(svc.name, 120),
          description: clampStr(svc.description, 300),
          priceGhs: Math.max(0, Math.min(100000, Number(svc.priceGhs) || 0)),
          imageUrl: svc.imageUrl.slice(0, 700000),
          visible: Boolean(svc.visible),
          isPopular: Boolean(svc.isPopular),
          sortOrder: idx + 1,
          updatedAt: serverTimestamp(),
        });
      });

      gallery.forEach((item, idx) => {
        batch.set(doc(db, 'gallery', item.id), {
          title: clampStr(item.title, 120),
          category: clampStr(item.category, 80),
          imageUrl: item.imageUrl.slice(0, 700000),
          sortOrder: idx + 1,
          updatedAt: serverTimestamp(),
        });
      });

      barbers.forEach((barber, idx) => {
        batch.set(doc(db, 'barbers', barber.id), {
          name: clampStr(barber.name, 100),
          specialty: clampStr(barber.specialty, 140),
          bio: clampStr(barber.bio, 350),
          imageUrl: barber.imageUrl.slice(0, 700000),
          sortOrder: idx + 1,
          updatedAt: serverTimestamp(),
        });
      });

      testimonials.forEach((t, idx) => {
        batch.set(doc(db, 'testimonials', t.id), {
          customerName: clampStr(t.customerName, 100),
          reviewText: clampStr(t.reviewText, 400),
          rating: Math.max(1, Math.min(5, Math.round(t.rating))),
          sortOrder: idx + 1,
          updatedAt: serverTimestamp(),
        });
      });

      await batch.commit();
      setIsFirestoreSeeded(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
    }
  }, [barbers, gallery, isOwnerAdmin, services, siteConfig, testimonials]);

  // Auto-seed defaults to Firestore the first time the verified owner opens Admin
  useEffect(() => {
    if (isOwnerAdmin && !isFirestoreSeeded) {
      void seedDefaultsToFirestore();
    }
  }, [isOwnerAdmin, isFirestoreSeeded, seedDefaultsToFirestore]);

  const saveSiteConfig = useCallback(async (config: SiteConfig) => {
    const path = 'site_config/main';
    try {
      await setDoc(doc(db, 'site_config', 'main'), sanitizeSiteConfigPayload(config));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }, []);

  const saveService = useCallback(async (service: BarberService) => {
    const safeId = service.id.replace(/[^a-zA-Z0-9_-]/g, '') || `service-${Date.now()}`;
    const path = `services/${safeId}`;
    try {
      await setDoc(doc(db, 'services', safeId), {
        name: clampStr(service.name, 120) || 'Barbering Service',
        description: clampStr(service.description, 300) || 'Professional grooming service.',
        priceGhs: Math.max(0, Math.min(100000, Number(service.priceGhs) || 0)),
        imageUrl: service.imageUrl.slice(0, 700000),
        visible: Boolean(service.visible),
        isPopular: Boolean(service.isPopular),
        sortOrder: Math.max(0, Math.min(100, Math.round(service.sortOrder))),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }, []);

  const deleteService = useCallback(async (id: string) => {
    const path = `services/${id}`;
    try {
      await deleteDoc(doc(db, 'services', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }, []);

  const saveGalleryItem = useCallback(async (item: GalleryItem) => {
    const safeId = item.id.replace(/[^a-zA-Z0-9_-]/g, '') || `gallery-${Date.now()}`;
    const path = `gallery/${safeId}`;
    try {
      await setDoc(doc(db, 'gallery', safeId), {
        title: clampStr(item.title, 120) || 'Fresh Cut',
        category: clampStr(item.category, 80) || 'Haircuts',
        imageUrl: item.imageUrl.slice(0, 700000),
        sortOrder: Math.max(0, Math.min(1000, Math.round(item.sortOrder))),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }, []);

  const deleteGalleryItem = useCallback(async (id: string) => {
    const path = `gallery/${id}`;
    try {
      await deleteDoc(doc(db, 'gallery', id));
      setGallery((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }, []);

  const saveBarber = useCallback(async (barber: BarberProfile) => {
    const safeId = barber.id.replace(/[^a-zA-Z0-9_-]/g, '') || `barber-${Date.now()}`;
    const path = `barbers/${safeId}`;
    try {
      await setDoc(doc(db, 'barbers', safeId), {
        name: clampStr(barber.name, 100) || 'Master Barber',
        specialty: clampStr(barber.specialty, 140) || 'Fades & Grooming',
        bio: clampStr(barber.bio, 350) || 'Experienced Tamale barber dedicated to clean results.',
        imageUrl: barber.imageUrl.slice(0, 700000),
        sortOrder: Math.max(0, Math.min(100, Math.round(barber.sortOrder))),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }, []);

  const deleteBarber = useCallback(async (id: string) => {
    const path = `barbers/${id}`;
    try {
      await deleteDoc(doc(db, 'barbers', id));
      setBarbers((prev) => prev.filter((b) => b.id !== id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }, []);

  const saveTestimonial = useCallback(async (testimonial: Testimonial) => {
    const safeId = testimonial.id.replace(/[^a-zA-Z0-9_-]/g, '') || `testimonial-${Date.now()}`;
    const path = `testimonials/${safeId}`;
    try {
      await setDoc(doc(db, 'testimonials', safeId), {
        customerName: clampStr(testimonial.customerName, 100) || 'Customer',
        reviewText: clampStr(testimonial.reviewText, 400) || 'Great service and clean haircut.',
        rating: Math.max(1, Math.min(5, Math.round(testimonial.rating))),
        sortOrder: Math.max(0, Math.min(100, Math.round(testimonial.sortOrder))),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }, []);

  const deleteTestimonial = useCallback(async (id: string) => {
    const path = `testimonials/${id}`;
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }, []);

  const visibleServices = services.filter((s) => s.visible);
  const popularServices = visibleServices.filter((s) => s.isPopular).slice(0, 3);
  const effectivePopular =
    popularServices.length === 3 ? popularServices : visibleServices.slice(0, 3);

  return (
    <ShopContext.Provider
      value={{
        siteConfig,
        services,
        visibleServices,
        popularServices: effectivePopular,
        gallery,
        barbers,
        testimonials,
        user,
        authReady,
        isOwnerAdmin,
        isFirestoreSeeded,
        signInOwner,
        signOutOwner,
        seedDefaultsToFirestore,
        saveSiteConfig,
        saveService,
        deleteService,
        saveGalleryItem,
        deleteGalleryItem,
        saveBarber,
        deleteBarber,
        saveTestimonial,
        deleteTestimonial,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error('useShop must be used inside a ShopProvider');
  }
  return ctx;
}
