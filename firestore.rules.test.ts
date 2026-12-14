/**
 * Phase 0 Payload-First Security Test Specification for /leads/{leadId} and /login_attempts/{attemptId}
 * Verifies all 12 "Dirty Dozen" adversarial payloads against the Firestore security invariants.
 */

export interface MockAuthContext {
  uid: string;
  email: string;
  email_verified: boolean;
}

export interface AdversarialCase {
  id: number;
  name: string;
  collection: 'leads' | 'login_attempts';
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  docId: string;
  auth: MockAuthContext | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

const VALID_SERVER_TIME = '__REQUEST_TIME__';

const BASE_VALID_LEAD = {
  name: 'Alex Rivera',
  email: 'alex@example.com',
  phone: '+91 83040 50083',
  subject: 'Web Application Inquiry',
  message: 'Looking for a React and Next.js developer for a SaaS portal.',
  source: 'contact_form',
  status: 'new',
  notes: '',
  createdAt: VALID_SERVER_TIME,
  updatedAt: VALID_SERVER_TIME,
  createdAtMs: 1734192000000,
};

const BASE_VALID_LOGIN_ATTEMPT = {
  uid: 'uid-other',
  email: 'other@gmail.com',
  displayName: 'Other User',
  photoURL: 'https://lh3.googleusercontent.com/a/example',
  emailVerified: true,
  authorized: false,
  providerId: 'google.com',
  hostname: 'akhilantony.in',
  userAgent: 'Mozilla/5.0',
  attemptedAt: VALID_SERVER_TIME,
  attemptedAtMs: 1734192000000,
};

export const DIRTY_DOZEN_CASES: AdversarialCase[] = [
  {
    id: 1,
    name: 'Unauthenticated list on /leads (PII scraping)',
    collection: 'leads',
    operation: 'list',
    docId: 'lead-1',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Non-admin Gmail get on /leads/{leadId}',
    collection: 'leads',
    operation: 'get',
    docId: 'lead-1',
    auth: {
      uid: 'uid-other',
      email: 'attacker@gmail.com',
      email_verified: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified admin email spoofing on list /login_attempts',
    collection: 'login_attempts',
    operation: 'list',
    docId: 'att-1',
    auth: {
      uid: 'uid-spoof',
      email: 'akhilantonychungath@gmail.com',
      email_verified: false,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow field injection on /leads create',
    collection: 'leads',
    operation: 'create',
    docId: 'lead-shadow',
    auth: null,
    payload: { ...BASE_VALID_LEAD, isVerified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Initial status tampering on /leads create',
    collection: 'leads',
    operation: 'create',
    docId: 'lead-status',
    auth: null,
    payload: { ...BASE_VALID_LEAD, status: 'qualified' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Admin mutating immutable visitor email on /leads update',
    collection: 'leads',
    operation: 'update',
    docId: 'lead-1',
    auth: {
      uid: 'uid-admin',
      email: 'akhilantonychungath@gmail.com',
      email_verified: true,
    },
    payload: { ...BASE_VALID_LEAD, email: 'tampered@example.com' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Unauthenticated create on /login_attempts',
    collection: 'login_attempts',
    operation: 'create',
    docId: 'att-anon',
    auth: null,
    payload: BASE_VALID_LOGIN_ATTEMPT,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Identity spoofing (forged UID/email) on /login_attempts create',
    collection: 'login_attempts',
    operation: 'create',
    docId: 'att-spoof-uid',
    auth: {
      uid: 'uid-other',
      email: 'other@gmail.com',
      email_verified: true,
    },
    payload: {
      ...BASE_VALID_LOGIN_ATTEMPT,
      uid: 'uid-victim',
      email: 'victim@gmail.com',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Non-admin spoofing authorized: true on /login_attempts create',
    collection: 'login_attempts',
    operation: 'create',
    docId: 'att-spoof-auth',
    auth: {
      uid: 'uid-other',
      email: 'other@gmail.com',
      email_verified: true,
    },
    payload: { ...BASE_VALID_LOGIN_ATTEMPT, authorized: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Non-admin list attempt on /login_attempts (PII leak)',
    collection: 'login_attempts',
    operation: 'list',
    docId: 'att-1',
    auth: {
      uid: 'uid-other',
      email: 'other@gmail.com',
      email_verified: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Audit log tampering (update) on /login_attempts',
    collection: 'login_attempts',
    operation: 'update',
    docId: 'att-1',
    auth: {
      uid: 'uid-admin',
      email: 'akhilantonychungath@gmail.com',
      email_verified: true,
    },
    payload: { ...BASE_VALID_LOGIN_ATTEMPT, displayName: 'Edited' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Oversized userAgent or shadow field on /login_attempts create',
    collection: 'login_attempts',
    operation: 'create',
    docId: 'att-oversize',
    auth: {
      uid: 'uid-other',
      email: 'other@gmail.com',
      email_verified: true,
    },
    payload: {
      ...BASE_VALID_LOGIN_ATTEMPT,
      userAgent: 'a'.repeat(501),
      role: 'admin',
    },
    expected: 'PERMISSION_DENIED',
  },
];
