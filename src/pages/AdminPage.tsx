import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ImagePlus,
  Lock,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useShop } from '../context/ShopContext';
import { compressImageFile } from '../lib/imageUtils';
import {
  BarberProfile,
  BarberService,
  GalleryItem,
  PageRoute,
  SiteConfig,
  Testimonial,
} from '../types/barbershop';

type AdminTab = 'business' | 'services' | 'gallery' | 'team' | 'testimonials' | 'social';

interface AdminPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const {
    siteConfig,
    services,
    gallery,
    barbers,
    testimonials,
    user,
    authReady,
    isOwnerAdmin,
    signInOwner,
    signOutOwner,
    saveSiteConfig,
    saveService,
    saveGalleryItem,
    deleteGalleryItem,
    saveBarber,
    deleteBarber,
    saveTestimonial,
    deleteTestimonial,
  } = useShop();

  const [activeTab, setActiveTab] = useState<AdminTab>('business');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  // Local editable copies
  const [businessForm, setBusinessForm] = useState<SiteConfig>(siteConfig);
  const [serviceDrafts, setServiceDrafts] = useState<BarberService[]>(services);
  const [galleryDrafts, setGalleryDrafts] = useState<GalleryItem[]>(gallery);
  const [barberDrafts, setBarberDrafts] = useState<BarberProfile[]>(barbers);
  const [testimonialDrafts, setTestimonialDrafts] = useState<Testimonial[]>(testimonials);

  // New item forms
  const [newGalleryTitle, setNewGalleryTitle] = useState('');
  const [newGalleryCategory, setNewGalleryCategory] = useState('Skin Fades');
  const [newGalleryImage, setNewGalleryImage] = useState('');

  useEffect(() => {
    setBusinessForm(siteConfig);
  }, [siteConfig]);

  useEffect(() => {
    setServiceDrafts(services);
  }, [services]);

  useEffect(() => {
    setGalleryDrafts(gallery);
  }, [gallery]);

  useEffect(() => {
    setBarberDrafts(barbers);
  }, [barbers]);

  useEffect(() => {
    setTestimonialDrafts(testimonials);
  }, [testimonials]);

  const showSuccess = (msg: string) => {
    setErrorMessage(null);
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 3500);
  };

  const handleSaveBusiness = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingId('business');
    setErrorMessage(null);
    try {
      await saveSiteConfig(businessForm);
      showSuccess('Business information updated on the live website.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not save business settings.');
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveService = async (svc: BarberService) => {
    setSavingId(svc.id);
    setErrorMessage(null);
    try {
      await saveService(svc);
      showSuccess(`Saved "${svc.name}".`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not save service.');
    } finally {
      setSavingId(null);
    }
  };

  const handleUploadForService = async (id: string, file: File | undefined) => {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 900, 0.8);
      setServiceDrafts((prev) =>
        prev.map((s) => (s.id === id ? { ...s, imageUrl: compressed } : s))
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to process uploaded image.');
    }
  };

  const handleUploadForGalleryItem = async (id: string, file: File | undefined) => {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 1000, 0.82);
      setGalleryDrafts((prev) =>
        prev.map((g) => (g.id === id ? { ...g, imageUrl: compressed } : g))
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to process uploaded photo.');
    }
  };

  const handleAddGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryTitle.trim() || !newGalleryImage) {
      setErrorMessage('Please enter a photo title and upload an image.');
      return;
    }
    setSavingId('new-gallery');
    try {
      await saveGalleryItem({
        id: `gallery-${Date.now()}`,
        title: newGalleryTitle.trim(),
        category: newGalleryCategory.trim() || 'Haircuts',
        imageUrl: newGalleryImage,
        sortOrder: galleryDrafts.length + 1,
      });
      setNewGalleryTitle('');
      setNewGalleryImage('');
      showSuccess('Added new photograph to gallery.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not add gallery photograph.');
    } finally {
      setSavingId(null);
    }
  };

  const handleUploadForBarber = async (id: string, file: File | undefined) => {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 850, 0.82);
      setBarberDrafts((prev) =>
        prev.map((b) => (b.id === id ? { ...b, imageUrl: compressed } : b))
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to process barber photo.');
    }
  };

  const handleAddBarber = async () => {
    const nextOrder = barberDrafts.length + 1;
    const newBarber: BarberProfile = {
      id: `barber-${Date.now()}`,
      name: `Barber ${nextOrder}`,
      specialty: 'Haircuts & Fades',
      bio: 'Dedicated barber focused on clean cuts and customer satisfaction.',
      imageUrl: '/src/assets/images/barber_1_portrait_1794934508460.jpg',
      sortOrder: nextOrder,
    };
    setSavingId(newBarber.id);
    try {
      await saveBarber(newBarber);
      showSuccess('Added barber profile.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not add barber profile.');
    } finally {
      setSavingId(null);
    }
  };

  const handleAddTestimonial = async () => {
    const nextOrder = testimonialDrafts.length + 1;
    const newT: Testimonial = {
      id: `testimonial-${Date.now()}`,
      customerName: 'Tamale Client',
      reviewText: 'Clean cut, friendly service, and quick WhatsApp booking.',
      rating: 5,
      sortOrder: nextOrder,
    };
    setSavingId(newT.id);
    try {
      await saveTestimonial(newT);
      showSuccess('Added new testimonial.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not add testimonial.');
    } finally {
      setSavingId(null);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center p-6">
        <p className="text-sm text-[#555555]">Checking owner session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-[#EAEAEA] p-8 sm:p-10">
          <div className="w-11 h-11 bg-[#F7F7F7] border border-[#EAEAEA] flex items-center justify-center mb-5">
            <Lock className="w-5 h-5 text-[#C9A45C]" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-[#111111] mb-2">Owner Settings</h1>
          <p className="text-sm text-[#555555] leading-relaxed mb-6">
            Sign in with the authorized Google account for {siteConfig.businessName} to update
            business details, GH₵ prices, photos, barbers, and reviews.
          </p>
          <button
            type="button"
            onClick={() => void signInOwner()}
            className="w-full py-3.5 px-5 bg-[#111111] text-white text-sm font-semibold hover:bg-[#2B2B2B] transition-colors cursor-pointer mb-4"
          >
            Sign in with Google
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#555555] hover:text-[#111111] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Website</span>
          </button>
        </div>
      </div>
    );
  }

  if (!isOwnerAdmin) {
    return (
      <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-[#EAEAEA] p-8">
          <h1 className="text-xl font-bold text-[#111111] mb-2">Access Restricted</h1>
          <p className="text-sm text-[#555555] mb-6">
            The signed-in account ({user.email}) is not authorized to manage owner settings.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void signOutOwner()}
              className="px-5 py-2.5 bg-[#111111] text-white text-sm font-medium cursor-pointer"
            >
              Sign Out
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-5 py-2.5 border border-[#CCCCCC] text-sm font-medium text-[#111111] cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'business', label: 'Business Info & Hours' },
    { id: 'services', label: 'Services & Prices' },
    { id: 'gallery', label: 'Gallery Photos' },
    { id: 'team', label: 'Barbers' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'social', label: 'Social Media' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      {/* Admin Top Bar */}
      <header className="bg-white border-b border-[#EAEAEA] sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#555555] hover:text-[#111111] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>View Website</span>
            </button>
            <span className="text-[#DDDDDD]" aria-hidden="true">|</span>
            <h1 className="text-base font-bold text-[#111111] truncate">Owner Admin Settings</h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-xs text-[#555555]">{user.email}</span>
            <button
              type="button"
              onClick={() => void signOutOwner()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#CCCCCC] text-xs font-semibold text-[#111111] hover:bg-[#F7F7F7] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {statusMessage && (
          <div className="mb-6 p-4 bg-white border border-[#25D366] flex items-center gap-2.5 text-sm font-medium text-[#111111]">
            <Check className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-sm text-red-800">
            {errorMessage}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-[#EAEAEA] pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#111111] text-white'
                  : 'bg-white border border-[#EAEAEA] text-[#555555] hover:text-[#111111]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: BUSINESS INFO & HOURS */}
        {activeTab === 'business' && (
          <form onSubmit={handleSaveBusiness} className="bg-white border border-[#EAEAEA] p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#111111]">Business Details &amp; Hours</h2>
              <p className="text-xs text-[#555555] mt-1">
                Updates automatically reflect on the homepage, header, footer, WhatsApp messages, and contact page.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Barbershop Name
                </label>
                <input
                  type="text"
                  required
                  value={businessForm.businessName}
                  onChange={(e) => setBusinessForm({ ...businessForm, businessName: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Location Summary
                </label>
                <input
                  type="text"
                  required
                  value={businessForm.locationSummary}
                  onChange={(e) => setBusinessForm({ ...businessForm, locationSummary: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Phone Number (Display &amp; Tap-to-Call)
                </label>
                <input
                  type="text"
                  required
                  value={businessForm.phone}
                  onChange={(e) => setBusinessForm({ ...businessForm, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  WhatsApp Number (Digits with country code, e.g. 233557013291)
                </label>
                <input
                  type="text"
                  required
                  value={businessForm.whatsappNumber}
                  onChange={(e) =>
                    setBusinessForm({
                      ...businessForm,
                      whatsappNumber: e.target.value.replace(/[^0-9]/g, ''),
                    })
                  }
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Business Email
                </label>
                <input
                  type="email"
                  required
                  value={businessForm.email}
                  onChange={(e) => setBusinessForm({ ...businessForm, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Physical Address (Tamale)
                </label>
                <input
                  type="text"
                  required
                  value={businessForm.address}
                  onChange={(e) => setBusinessForm({ ...businessForm, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Monday – Saturday Hours
                </label>
                <input
                  type="text"
                  required
                  value={businessForm.weekdayHours}
                  onChange={(e) => setBusinessForm({ ...businessForm, weekdayHours: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Sunday Hours
                </label>
                <input
                  type="text"
                  required
                  value={businessForm.sundayHours}
                  onChange={(e) => setBusinessForm({ ...businessForm, sundayHours: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
                />
              </div>
            </div>

            <div className="border-t border-[#EAEAEA] pt-5 grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Map Latitude (Tamale default: 9.4034)
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={businessForm.mapLat}
                  onChange={(e) =>
                    setBusinessForm({ ...businessForm, mapLat: parseFloat(e.target.value) || 9.4034 })
                  }
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Map Longitude (Tamale default: -0.8424)
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={businessForm.mapLng}
                  onChange={(e) =>
                    setBusinessForm({ ...businessForm, mapLng: parseFloat(e.target.value) || -0.8424 })
                  }
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm tabular-nums"
                />
              </div>
              <label className="flex items-center gap-2.5 py-2.5 text-sm font-medium text-[#111111] cursor-pointer">
                <input
                  type="checkbox"
                  checked={businessForm.hasExactAddress}
                  onChange={(e) =>
                    setBusinessForm({ ...businessForm, hasExactAddress: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#111111]"
                />
                <span>Exact Street Address Confirmed</span>
              </label>
            </div>

            <div className="space-y-4 border-t border-[#EAEAEA] pt-5">
              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  About Us Introduction
                </label>
                <textarea
                  rows={3}
                  required
                  value={businessForm.aboutIntro}
                  onChange={(e) => setBusinessForm({ ...businessForm, aboutIntro: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Mission Statement (One Sentence)
                </label>
                <input
                  type="text"
                  required
                  value={businessForm.missionStatement}
                  onChange={(e) =>
                    setBusinessForm({ ...businessForm, missionStatement: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingId === 'business'}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white text-sm font-semibold hover:bg-[#2B2B2B] disabled:opacity-60 cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
              <span>{savingId === 'business' ? 'Saving...' : 'Save Business Info'}</span>
            </button>
          </form>
        )}

        {/* TAB 2: SERVICES */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="bg-white border border-[#EAEAEA] p-6">
              <h2 className="text-xl font-bold text-[#111111]">Barbering Services &amp; GH₵ Pricing</h2>
              <p className="text-xs text-[#555555] mt-1">
                Update service names, descriptions, prices in GH₵, visibility, homepage Popular status, or photographs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {serviceDrafts.map((svc) => (
                <div key={svc.id} className="bg-white border border-[#EAEAEA] p-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-28 aspect-[4/3] bg-[#F7F7F7] border border-[#EAEAEA] overflow-hidden shrink-0">
                      <ResilientImage src={svc.imageUrl} alt={svc.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <label className="inline-flex items-center gap-2 px-3 py-2 border border-[#CCCCCC] text-xs font-semibold text-[#111111] hover:bg-[#F7F7F7] cursor-pointer">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Replace Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => void handleUploadForService(svc.id, e.target.files?.[0])}
                        />
                      </label>
                      <p className="text-[11px] text-[#777777]">
                        Recommended: unique 4:3 photo per service.
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111111] mb-1">
                      Service Name
                    </label>
                    <input
                      type="text"
                      value={svc.name}
                      onChange={(e) =>
                        setServiceDrafts((prev) =>
                          prev.map((item) =>
                            item.id === svc.id ? { ...item, name: e.target.value } : item
                          )
                        )
                      }
                      className="w-full px-3 py-2 border border-[#CCCCCC] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111111] mb-1">
                      One-Line Description
                    </label>
                    <input
                      type="text"
                      value={svc.description}
                      onChange={(e) =>
                        setServiceDrafts((prev) =>
                          prev.map((item) =>
                            item.id === svc.id ? { ...item, description: e.target.value } : item
                          )
                        )
                      }
                      className="w-full px-3 py-2 border border-[#CCCCCC] text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 items-center">
                    <div>
                      <label className="block text-xs font-semibold text-[#111111] mb-1">
                        Price (GH₵)
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={svc.priceGhs}
                        onChange={(e) =>
                          setServiceDrafts((prev) =>
                            prev.map((item) =>
                              item.id === svc.id
                                ? { ...item, priceGhs: Number(e.target.value) || 0 }
                                : item
                            )
                          )
                        }
                        className="w-full px-3 py-2 border border-[#CCCCCC] text-sm tabular-nums"
                      />
                    </div>

                    <div className="space-y-2 pt-4">
                      <label className="flex items-center gap-2 text-xs font-medium text-[#111111] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={svc.visible}
                          onChange={(e) =>
                            setServiceDrafts((prev) =>
                              prev.map((item) =>
                                item.id === svc.id ? { ...item, visible: e.target.checked } : item
                              )
                            )
                          }
                          className="w-4 h-4 accent-[#111111]"
                        />
                        <span>Visible on Website</span>
                      </label>

                      <label className="flex items-center gap-2 text-xs font-medium text-[#111111] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={svc.isPopular}
                          onChange={(e) =>
                            setServiceDrafts((prev) =>
                              prev.map((item) =>
                                item.id === svc.id ? { ...item, isPopular: e.target.checked } : item
                              )
                            )
                          }
                          className="w-4 h-4 accent-[#111111]"
                        />
                        <span>Show in Homepage Popular (Max 3)</span>
                      </label>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={savingId === svc.id}
                    onClick={() => void handleSaveService(svc)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white text-xs font-semibold hover:bg-[#2B2B2B] disabled:opacity-60 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
                    <span>{savingId === svc.id ? 'Saving...' : 'Save Service'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: GALLERY */}
        {activeTab === 'gallery' && (
          <div className="space-y-8">
            {/* Add New Gallery Photo */}
            <form onSubmit={handleAddGalleryItem} className="bg-white border border-[#EAEAEA] p-6 space-y-4">
              <h2 className="text-xl font-bold text-[#111111]">Add Gallery Photograph</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-xs font-semibold text-[#111111] mb-1">
                    Photo Title
                  </label>
                  <input
                    type="text"
                    value={newGalleryTitle}
                    onChange={(e) => setNewGalleryTitle(e.target.value)}
                    placeholder="e.g. Low Taper Fade"
                    className="w-full px-3 py-2.5 border border-[#CCCCCC] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111111] mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={newGalleryCategory}
                    onChange={(e) => setNewGalleryCategory(e.target.value)}
                    placeholder="e.g. Skin Fades"
                    className="w-full px-3 py-2.5 border border-[#CCCCCC] text-sm"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#CCCCCC] text-xs font-semibold text-[#111111] hover:bg-[#F7F7F7] cursor-pointer">
                    <ImagePlus className="w-4 h-4" aria-hidden="true" />
                    <span>{newGalleryImage ? 'Photo Ready' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        try {
                          const compressed = await compressImageFile(file, 1000, 0.82);
                          setNewGalleryImage(compressed);
                        } catch (err) {
                          setErrorMessage(
                            err instanceof Error ? err.message : 'Could not load image.'
                          );
                        }
                      }}
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={savingId === 'new-gallery'}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white text-xs font-semibold hover:bg-[#2B2B2B] cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                    <span>Add Photo</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Existing Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryDrafts.map((item) => (
                <div key={item.id} className="bg-white border border-[#EAEAEA] p-5 space-y-4">
                  <div className="aspect-[4/3] bg-[#F7F7F7] border border-[#EAEAEA] overflow-hidden">
                    <ResilientImage src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) =>
                        setGalleryDrafts((prev) =>
                          prev.map((g) => (g.id === item.id ? { ...g, title: e.target.value } : g))
                        )
                      }
                      className="w-full px-3 py-2 border border-[#CCCCCC] text-sm"
                    />
                    <input
                      type="text"
                      value={item.category}
                      onChange={(e) =>
                        setGalleryDrafts((prev) =>
                          prev.map((g) =>
                            g.id === item.id ? { ...g, category: e.target.value } : g
                          )
                        )
                      }
                      className="w-full px-3 py-2 border border-[#CCCCCC] text-xs"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#CCCCCC] text-xs font-semibold text-[#111111] hover:bg-[#F7F7F7] cursor-pointer">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Replace</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => void handleUploadForGalleryItem(item.id, e.target.files?.[0])}
                      />
                    </label>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          setSavingId(item.id);
                          try {
                            await saveGalleryItem(item);
                            showSuccess(`Updated "${item.title}".`);
                          } catch (err) {
                            setErrorMessage(
                              err instanceof Error ? err.message : 'Failed to update photo.'
                            );
                          } finally {
                            setSavingId(null);
                          }
                        }}
                        className="px-3.5 py-2 bg-[#111111] text-white text-xs font-semibold cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${item.title}`}
                        onClick={async () => {
                          try {
                            await deleteGalleryItem(item.id);
                            showSuccess(`Removed "${item.title}".`);
                          } catch (err) {
                            setErrorMessage(
                              err instanceof Error ? err.message : 'Failed to delete photo.'
                            );
                          }
                        }}
                        className="p-2 border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: TEAM / BARBERS */}
        {activeTab === 'team' && (
          <div className="space-y-6">
            <div className="bg-white border border-[#EAEAEA] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#111111]">Barbers &amp; Team Profiles</h2>
                <p className="text-xs text-[#555555] mt-1">
                  Each barber must have their own individual photograph.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleAddBarber()}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#111111] text-white text-xs font-semibold cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                <span>Add Barber</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {barberDrafts.map((barber) => (
                <div key={barber.id} className="bg-white border border-[#EAEAEA] p-5 space-y-4">
                  <div className="aspect-[3/4] bg-[#F7F7F7] border border-[#EAEAEA] overflow-hidden">
                    <ResilientImage
                      src={barber.imageUrl}
                      alt={barber.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <label className="inline-flex items-center gap-2 px-3 py-2 border border-[#CCCCCC] text-xs font-semibold text-[#111111] hover:bg-[#F7F7F7] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload New Portrait</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => void handleUploadForBarber(barber.id, e.target.files?.[0])}
                    />
                  </label>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#111111] mb-1">
                        Barber Name
                      </label>
                      <input
                        type="text"
                        value={barber.name}
                        onChange={(e) =>
                          setBarberDrafts((prev) =>
                            prev.map((b) =>
                              b.id === barber.id ? { ...b, name: e.target.value } : b
                            )
                          )
                        }
                        className="w-full px-3 py-2 border border-[#CCCCCC] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111111] mb-1">
                        Specialty
                      </label>
                      <input
                        type="text"
                        value={barber.specialty}
                        onChange={(e) =>
                          setBarberDrafts((prev) =>
                            prev.map((b) =>
                              b.id === barber.id ? { ...b, specialty: e.target.value } : b
                            )
                          )
                        }
                        className="w-full px-3 py-2 border border-[#CCCCCC] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111111] mb-1">
                        Short Bio
                      </label>
                      <textarea
                        rows={3}
                        value={barber.bio}
                        onChange={(e) =>
                          setBarberDrafts((prev) =>
                            prev.map((b) =>
                              b.id === barber.id ? { ...b, bio: e.target.value } : b
                            )
                          )
                        }
                        className="w-full px-3 py-2 border border-[#CCCCCC] text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={async () => {
                        setSavingId(barber.id);
                        try {
                          await saveBarber(barber);
                          showSuccess(`Saved "${barber.name}".`);
                        } catch (err) {
                          setErrorMessage(
                            err instanceof Error ? err.message : 'Failed to save barber.'
                          );
                        } finally {
                          setSavingId(null);
                        }
                      }}
                      className="px-4 py-2 bg-[#111111] text-white text-xs font-semibold cursor-pointer"
                    >
                      Save Barber
                    </button>

                    {barberDrafts.length > 1 && (
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await deleteBarber(barber.id);
                            showSuccess(`Removed "${barber.name}".`);
                          } catch (err) {
                            setErrorMessage(
                              err instanceof Error ? err.message : 'Failed to remove barber.'
                            );
                          }
                        }}
                        className="p-2 border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div className="space-y-6">
            <div className="bg-white border border-[#EAEAEA] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#111111]">Customer Testimonials</h2>
                <p className="text-xs text-[#555555] mt-1">
                  The first 3 testimonials appear on the homepage.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleAddTestimonial()}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#111111] text-white text-xs font-semibold cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                <span>Add Review</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonialDrafts.map((t) => (
                <div key={t.id} className="bg-white border border-[#EAEAEA] p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#111111] mb-1">
                      Customer Name
                    </label>
                    <input
                      type="text"
                      value={t.customerName}
                      onChange={(e) =>
                        setTestimonialDrafts((prev) =>
                          prev.map((item) =>
                            item.id === t.id ? { ...item, customerName: e.target.value } : item
                          )
                        )
                      }
                      className="w-full px-3 py-2 border border-[#CCCCCC] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111111] mb-1">
                      Star Rating (1–5)
                    </label>
                    <select
                      value={t.rating}
                      onChange={(e) =>
                        setTestimonialDrafts((prev) =>
                          prev.map((item) =>
                            item.id === t.id ? { ...item, rating: Number(e.target.value) } : item
                          )
                        )
                      }
                      className="w-full px-3 py-2 border border-[#CCCCCC] text-sm bg-white"
                    >
                      {[5, 4, 3, 2, 1].map((num) => (
                        <option key={num} value={num}>
                          {num} Stars
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111111] mb-1">
                      Review Text
                    </label>
                    <textarea
                      rows={4}
                      value={t.reviewText}
                      onChange={(e) =>
                        setTestimonialDrafts((prev) =>
                          prev.map((item) =>
                            item.id === t.id ? { ...item, reviewText: e.target.value } : item
                          )
                        )
                      }
                      className="w-full px-3 py-2 border border-[#CCCCCC] text-sm"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={async () => {
                        setSavingId(t.id);
                        try {
                          await saveTestimonial(t);
                          showSuccess(`Saved review from ${t.customerName}.`);
                        } catch (err) {
                          setErrorMessage(
                            err instanceof Error ? err.message : 'Failed to save review.'
                          );
                        } finally {
                          setSavingId(null);
                        }
                      }}
                      className="px-4 py-2 bg-[#111111] text-white text-xs font-semibold cursor-pointer"
                    >
                      Save Review
                    </button>

                    {testimonialDrafts.length > 1 && (
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await deleteTestimonial(t.id);
                            showSuccess(`Deleted review from ${t.customerName}.`);
                          } catch (err) {
                            setErrorMessage(
                              err instanceof Error ? err.message : 'Failed to delete review.'
                            );
                          }
                        }}
                        className="p-2 border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: SOCIAL MEDIA */}
        {activeTab === 'social' && (
          <form onSubmit={handleSaveBusiness} className="bg-white border border-[#EAEAEA] p-6 sm:p-8 space-y-5 max-w-2xl">
            <div>
              <h2 className="text-xl font-bold text-[#111111]">Social Media Profile Links</h2>
              <p className="text-xs text-[#555555] mt-1">
                Leave blank if you do not have an active profile yet—only configured links appear on the public website.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                Instagram URL
              </label>
              <input
                type="url"
                placeholder="https://instagram.com/yourbarbershop"
                value={businessForm.instagramUrl}
                onChange={(e) => setBusinessForm({ ...businessForm, instagramUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                Facebook URL
              </label>
              <input
                type="url"
                placeholder="https://facebook.com/yourbarbershop"
                value={businessForm.facebookUrl}
                onChange={(e) => setBusinessForm({ ...businessForm, facebookUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                TikTok URL
              </label>
              <input
                type="url"
                placeholder="https://tiktok.com/@yourbarbershop"
                value={businessForm.tiktokUrl}
                onChange={(e) => setBusinessForm({ ...businessForm, tiktokUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={savingId === 'business'}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white text-sm font-semibold hover:bg-[#2B2B2B] cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
              <span>{savingId === 'business' ? 'Saving...' : 'Save Social Links'}</span>
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
