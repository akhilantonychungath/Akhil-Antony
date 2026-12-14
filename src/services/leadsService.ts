import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  type DocumentData,
} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  handleFirestoreError,
  isAuthorizedAdminUser,
  OperationType,
} from '../lib/firebase';

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'archived';
export type LeadSource = 'contact_form' | 'chatbot';

export const LEAD_CONSTRAINTS = {
  nameMin: 1,
  nameMax: 120,
  emailMin: 3,
  emailMax: 254,
  emailPattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  phoneMax: 30,
  subjectMin: 1,
  subjectMax: 200,
  messageMin: 1,
  messageMax: 5000,
  notesMax: 5000,
  chatTranscriptMax: 20000,
} as const;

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
  storage: 'firebase';
}

const LEADS_COLLECTION = 'leads';
const LEADS_QUERY_LIMIT = 200;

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
  const updatedAtMs = toMillis(
    data.updatedAt,
    toMillis(data.updatedAtMs, createdAtMs),
  );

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
    chatTranscript: data.chatTranscript
      ? String(data.chatTranscript)
      : undefined,
    createdAtMs,
    updatedAtMs,
  };
}

export function extractFriendlyFirestoreError(err: unknown, fallback: string): string {
  if (!(err instanceof Error)) return fallback;
  try {
    const parsed = JSON.parse(err.message) as { error?: string };
    if (parsed?.error) {
      if (parsed.error.toLowerCase().includes('permission')) {
        return 'Permission denied. Please sign in with the authorized admin Gmail account.';
      }
      if (parsed.error.toLowerCase().includes('quota exceeded')) {
        return 'Firestore daily quota exceeded. Quota resets at midnight Pacific time.';
      }
      return parsed.error;
    }
  } catch {
    // Not structured JSON
  }
  return err.message || fallback;
}

export async function createLead(input: LeadInput): Promise<CreateLeadResult> {
  const name = input.name.trim().slice(0, LEAD_CONSTRAINTS.nameMax);
  const email = input.email.trim().slice(0, LEAD_CONSTRAINTS.emailMax);
  const phone = (input.phone ?? '').trim().slice(0, LEAD_CONSTRAINTS.phoneMax);
  const subject = (input.subject.trim() || 'Portfolio Inquiry').slice(
    0,
    LEAD_CONSTRAINTS.subjectMax,
  );
  const message = input.message.trim().slice(0, LEAD_CONSTRAINTS.messageMax);
  const chatTranscript = input.chatTranscript
    ?.trim()
    .slice(0, LEAD_CONSTRAINTS.chatTranscriptMax);

  if (name.length < LEAD_CONSTRAINTS.nameMin) {
    throw new Error('Please enter your name.');
  }
  if (
    email.length < LEAD_CONSTRAINTS.emailMin ||
    !LEAD_CONSTRAINTS.emailPattern.test(email)
  ) {
    throw new Error('Please enter a valid email address.');
  }
  if (message.length < LEAD_CONSTRAINTS.messageMin) {
    throw new Error('Please enter a message.');
  }

  const payload = {
    name,
    email,
    phone,
    subject,
    message,
    source: normalizeSource(input.source),
    status: 'new' as LeadStatus,
    notes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    createdAtMs: Date.now(),
    ...(chatTranscript ? { chatTranscript } : {}),
  };

  try {
    const docRef = await addDoc(collection(db, LEADS_COLLECTION), payload);
    return { id: docRef.id, storage: 'firebase' };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, LEADS_COLLECTION);
  }
}

export function subscribeToLeads(
  onData: (leads: LeadRecord[]) => void,
  onError: (message: string) => void,
): () => void {
  if (!isAuthorizedAdminUser(auth.currentUser)) {
    onError('Only the verified admin Gmail account can access leads.');
    return () => {};
  }

  const leadsQuery = query(
    collection(db, LEADS_COLLECTION),
    orderBy('createdAt', 'desc'),
    limit(LEADS_QUERY_LIMIT),
  );

  return onSnapshot(
    leadsQuery,
    (snapshot) => {
      const items = snapshot.docs.map((docSnap) =>
        mapFirestoreLead(docSnap.id, docSnap.data()),
      );
      onData(items);
    },
    (error) => {
      const errInfo = buildFirestoreErrorInfo(
        error,
        OperationType.LIST,
        LEADS_COLLECTION,
      );
      console.error('Firestore Error: ', JSON.stringify(errInfo));
      onError(
        extractFriendlyFirestoreError(
          new Error(JSON.stringify(errInfo)),
          'Unable to read leads from Firestore. Please verify you are signed in with your admin Gmail.',
        ),
      );
    },
  );
}

export async function updateLead(
  id: string,
  patch: Partial<Pick<LeadRecord, 'status' | 'notes'>>,
): Promise<void> {
  if (!isAuthorizedAdminUser(auth.currentUser)) {
    throw new Error('Only the verified admin Gmail account can update leads.');
  }

  const sanitizedPatch: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (patch.status !== undefined) {
    sanitizedPatch.status = normalizeStatus(patch.status);
  }
  if (patch.notes !== undefined) {
    sanitizedPatch.notes = patch.notes.slice(0, LEAD_CONSTRAINTS.notesMax);
  }

  const docPath = `${LEADS_COLLECTION}/${id}`;
  try {
    await updateDoc(doc(db, LEADS_COLLECTION, id), sanitizedPatch);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteLead(id: string): Promise<void> {
  if (!isAuthorizedAdminUser(auth.currentUser)) {
    throw new Error('Only the verified admin Gmail account can delete leads.');
  }

  const docPath = `${LEADS_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, LEADS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
