import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  type DocumentData,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'archived';
export type LeadSource = 'contact_form' | 'chatbot';

export interface LeadInput {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  source: LeadSource;
  chatTranscript?: string;
}

export interface LeadRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  source: LeadSource;
  status: LeadStatus;
  notes: string;
  chatTranscript?: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface CreateLeadResult {
  id: string;
  storage: 'firebase' | 'local_preview';
}

const LEADS_COLLECTION = 'leads';
const LOCAL_STORAGE_KEY = 'akhil_portfolio_leads_v1';
const LOCAL_EVENT_NAME = 'akhil-leads-updated';

function toMillis(value: unknown, fallback: number): number {
  if (value instanceof Timestamp) return value.toMillis();
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (
    value &&
    typeof value === 'object' &&
    'toMillis' in value &&
    typeof (value as { toMillis: () => number }).toMillis === 'function'
  ) {
    return (value as { toMillis: () => number }).toMillis();
  }
  return fallback;
}

function normalizeStatus(value: unknown): LeadStatus {
  if (
    value === 'new' ||
    value === 'contacted' ||
    value === 'qualified' ||
    value === 'archived'
  ) {
    return value;
  }
  return 'new';
}

function normalizeSource(value: unknown): LeadSource {
  return value === 'chatbot' ? 'chatbot' : 'contact_form';
}

function mapFirestoreLead(id: string, data: DocumentData): LeadRecord {
  const now = Date.now();
  const createdAtMs = toMillis(data.createdAt, toMillis(data.createdAtMs, now));
  const updatedAtMs = toMillis(data.updatedAt, toMillis(data.updatedAtMs, createdAtMs));

  return {
    id,
    name: String(data.name ?? 'Visitor'),
    email: String(data.email ?? ''),
    phone: String(data.phone ?? ''),
    subject: String(data.subject ?? 'Portfolio Inquiry'),
    message: String(data.message ?? ''),
    source: normalizeSource(data.source),
    status: normalizeStatus(data.status),
    notes: String(data.notes ?? ''),
    chatTranscript: data.chatTranscript ? String(data.chatTranscript) : undefined,
    createdAtMs,
    updatedAtMs,
  };
}

function readLocalLeads(): LeadRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as LeadRecord[];
    if (!Array.isArray(parsed)) return [];
    return parsed.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch {
    return [];
  }
}

function writeLocalLeads(leads: LeadRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(leads));
    window.dispatchEvent(new CustomEvent(LOCAL_EVENT_NAME));
  } catch {
    // Ignore localStorage quota/restriction errors
  }
}

export async function createLead(input: LeadInput): Promise<CreateLeadResult> {
  const payload = {
    name: input.name.trim(),
    email: input.email.trim(),
    phone: (input.phone ?? '').trim(),
    subject: input.subject.trim() || 'Portfolio Inquiry',
    message: input.message.trim(),
    source: input.source,
    status: 'new' as LeadStatus,
    notes: '',
    ...(input.chatTranscript?.trim()
      ? { chatTranscript: input.chatTranscript.trim() }
      : {}),
  };

  if (isFirebaseConfigured && db) {
    const docRef = await addDoc(collection(db, LEADS_COLLECTION), {
      ...payload,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdAtMs: Date.now(),
    });
    return { id: docRef.id, storage: 'firebase' };
  }

  const now = Date.now();
  const id = `local-${now}-${Math.random().toString(36).slice(2, 7)}`;
  const nextLead: LeadRecord = {
    id,
    ...payload,
    createdAtMs: now,
    updatedAtMs: now,
  };
  const existing = readLocalLeads();
  writeLocalLeads([nextLead, ...existing]);
  return { id, storage: 'local_preview' };
}

export function subscribeToLeads(
  onData: (leads: LeadRecord[]) => void,
  onError: (message: string) => void,
  useLocalPreview = false,
): () => void {
  if (!useLocalPreview && isFirebaseConfigured && db) {
    const leadsQuery = query(
      collection(db, LEADS_COLLECTION),
      orderBy('createdAt', 'desc'),
    );

    return onSnapshot(
      leadsQuery,
      (snapshot) => {
        const items = snapshot.docs.map((docSnap) =>
          mapFirestoreLead(docSnap.id, docSnap.data()),
        );
        onData(items);
      },
      (err) => {
        onError(
          err.message ||
            'Unable to read leads from Firestore. Check your Firestore rules and admin email.',
        );
      },
    );
  }

  const emitLocal = () => onData(readLocalLeads());
  emitLocal();

  if (typeof window === 'undefined') return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === LOCAL_STORAGE_KEY) emitLocal();
  };
  window.addEventListener(LOCAL_EVENT_NAME, emitLocal);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(LOCAL_EVENT_NAME, emitLocal);
    window.removeEventListener('storage', onStorage);
  };
}

export async function updateLead(
  id: string,
  patch: Partial<Pick<LeadRecord, 'status' | 'notes'>>,
  useLocalPreview = false,
): Promise<void> {
  if (!useLocalPreview && isFirebaseConfigured && db) {
    await updateDoc(doc(db, LEADS_COLLECTION, id), {
      ...patch,
      updatedAt: serverTimestamp(),
    });
    return;
  }

  const leads = readLocalLeads();
  const updated = leads.map((lead) =>
    lead.id === id ? { ...lead, ...patch, updatedAtMs: Date.now() } : lead,
  );
  writeLocalLeads(updated);
}

export async function deleteLead(id: string, useLocalPreview = false): Promise<void> {
  if (!useLocalPreview && isFirebaseConfigured && db) {
    await deleteDoc(doc(db, LEADS_COLLECTION, id));
    return;
  }

  const leads = readLocalLeads();
  writeLocalLeads(leads.filter((lead) => lead.id !== id));
}
