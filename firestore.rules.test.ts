/**
 * Firestore Security Rules Verification Spec ("Dirty Dozen" Payloads)
 * Designed to verify PERMISSION_DENIED on adversarial mutations.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collection: string;
  docId: string;
  auth: { uid?: string; email?: string; email_verified?: boolean } | null;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const dirtyDozenCases: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated site_config hijack',
    collection: 'site_config',
    docId: 'main',
    auth: null,
    operation: 'update',
    payload: { whatsappNumber: '233000000000' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Non-admin service price tamper',
    collection: 'services',
    docId: 'service-1',
    auth: { uid: 'attacker-1', email: 'attacker@example.com', email_verified: true },
    operation: 'update',
    payload: { priceGhs: 0 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Spoofed admin email with unverified token',
    collection: 'site_config',
    docId: 'main',
    auth: { uid: 'spoof-1', email: 'selasikomla514@gmail.com', email_verified: false },
    operation: 'update',
    payload: { businessName: 'Hijacked Shop' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow field injection on services',
    collection: 'services',
    docId: 'service-1',
    auth: { uid: 'owner-1', email: 'selasikomla514@gmail.com', email_verified: true },
    operation: 'update',
    payload: { name: 'Haircut', isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Unauthenticated list without visibility constraint',
    collection: 'services',
    docId: '',
    auth: null,
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Client-forged timestamp on service create',
    collection: 'services',
    docId: 'service-9',
    auth: { uid: 'owner-1', email: 'selasikomla514@gmail.com', email_verified: true },
    operation: 'create',
    payload: {
      name: 'Forged Cut',
      description: 'Test',
      priceGhs: 50,
      imageUrl: '/src/assets/images/test.jpg',
      visible: true,
      isPopular: false,
      sortOrder: 1,
      updatedAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Oversized businessName (>120 chars)',
    collection: 'site_config',
    docId: 'main',
    auth: { uid: 'owner-1', email: 'selasikomla514@gmail.com', email_verified: true },
    operation: 'update',
    payload: { businessName: 'A'.repeat(200) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Invalid document ID path poisoning',
    collection: 'services',
    docId: '../admins/hack',
    auth: { uid: 'owner-1', email: 'selasikomla514@gmail.com', email_verified: true },
    operation: 'create',
    payload: { name: 'Bad ID' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Negative service priceGhs',
    collection: 'services',
    docId: 'service-1',
    auth: { uid: 'owner-1', email: 'selasikomla514@gmail.com', email_verified: true },
    operation: 'update',
    payload: { priceGhs: -50 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Out-of-range testimonial rating',
    collection: 'testimonials',
    docId: 't-1',
    auth: { uid: 'owner-1', email: 'selasikomla514@gmail.com', email_verified: true },
    operation: 'update',
    payload: { rating: 99 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Unauthenticated read on admins collection',
    collection: 'admins',
    docId: 'owner-1',
    auth: null,
    operation: 'get',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Privilege escalation into admins collection',
    collection: 'admins',
    docId: 'attacker-1',
    auth: { uid: 'attacker-1', email: 'attacker@example.com', email_verified: true },
    operation: 'create',
    payload: { email: 'attacker@example.com', role: 'owner' },
    expected: 'PERMISSION_DENIED',
  },
];
