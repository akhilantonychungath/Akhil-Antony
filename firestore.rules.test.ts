/**
 * Phase 0 Payload-First Security Test Specification for /leads/{leadId}
 * Verifies all 12 "Dirty Dozen" adversarial payloads against the Lead security invariants.
 */

export interface MockAuthContext {
  uid: string;
  email: string;
  email_verified: boolean;
}

export interface AdversarialCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  leadId: string;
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

export const DIRTY_DOZEN_CASES: AdversarialCase[] = [
  {
    id: 1,
    name: 'Unauthenticated list on /leads (PII scraping)',
    operation: 'list',
    leadId: 'lead-1',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Non-admin Gmail get on /leads/{leadId}',
    operation: 'get',
    leadId: 'lead-1',
    auth: {
      uid: 'uid-other',
      email: 'attacker@gmail.com',
      email_verified: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified admin email spoofing on list /leads',
    operation: 'list',
    leadId: 'lead-1',
    auth: {
      uid: 'uid-spoof',
      email: 'akhilantonychungath@gmail.com',
      email_verified: false,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow field injection on create',
    operation: 'create',
    leadId: 'lead-shadow',
    auth: null,
    payload: { ...BASE_VALID_LEAD, isVerified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Initial status tampering on create',
    operation: 'create',
    leadId: 'lead-status',
    auth: null,
    payload: { ...BASE_VALID_LEAD, status: 'qualified' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Admin notes injection on create',
    operation: 'create',
    leadId: 'lead-notes',
    auth: null,
    payload: { ...BASE_VALID_LEAD, notes: 'Injected internal note' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Client timestamp spoofing on create',
    operation: 'create',
    leadId: 'lead-time',
    auth: null,
    payload: { ...BASE_VALID_LEAD, createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Document ID poisoning on create',
    operation: 'create',
    leadId: 'bad$id!!/../../admin',
    auth: null,
    payload: BASE_VALID_LEAD,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Oversized message payload (resource exhaustion) on create',
    operation: 'create',
    leadId: 'lead-oversize',
    auth: null,
    payload: { ...BASE_VALID_LEAD, message: 'x'.repeat(5001) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Non-admin update attempt',
    operation: 'update',
    leadId: 'lead-1',
    auth: {
      uid: 'uid-other',
      email: 'other@gmail.com',
      email_verified: true,
    },
    payload: { ...BASE_VALID_LEAD, status: 'contacted' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Admin attempting to mutate immutable visitor email on update',
    operation: 'update',
    leadId: 'lead-1',
    auth: {
      uid: 'uid-admin',
      email: 'akhilantonychungath@gmail.com',
      email_verified: true,
    },
    payload: { ...BASE_VALID_LEAD, email: 'tampered@example.com' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Non-admin delete attempt on /leads/{leadId}',
    operation: 'delete',
    leadId: 'lead-1',
    auth: {
      uid: 'uid-other',
      email: 'other@gmail.com',
      email_verified: true,
    },
    expected: 'PERMISSION_DENIED',
  },
];
