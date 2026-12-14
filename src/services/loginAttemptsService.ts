import type { User } from 'firebase/auth';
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
import { extractFriendlyFirestoreError, LEAD_CONSTRAINTS } from './leadsService';

export interface LoginAttemptRecord {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  emailVerified: boolean;
  authorized: boolean;
  providerId: string;
  hostname: string;
  userAgent: string;
  attemptedAtMs: number;
}

const LOGIN_ATTEMPTS_COLLECTION = 'login_attempts';
const LOGIN_ATTEMPTS_LIMIT = 200;

const LOGIN_ATTEMPT_CONSTRAINTS = {
  uidMax: 128,
  emailMax: 254,
  displayNameMax: 120,
  photoURLMax: 1000,
  providerIdMax: 60,
  hostnameMax: 255,
  userAgentMax: 500,
} as const;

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

function mapFirestoreLoginAttempt(
  id: string,
  data: DocumentData,
): LoginAttemptRecord {
  const now = Date.now();
  return {
    id,
    uid: String(data.uid ?? ''),
    email: String(data.email ?? ''),
    displayName: String(data.displayName ?? ''),
    photoURL: String(data.photoURL ?? ''),
    emailVerified: Boolean(data.emailVerified),
    authorized: Boolean(data.authorized),
    providerId: String(data.providerId ?? 'google.com'),
    hostname: String(data.hostname ?? ''),
    userAgent: String(data.userAgent ?? ''),
    attemptedAtMs: toMillis(
      data.attemptedAt,
      toMillis(data.attemptedAtMs, now),
    ),
  };
}

export function summarizeUserAgent(ua: string): string {
  if (!ua) return 'Unknown device';
  const browser = /Edg\//i.test(ua)
    ? 'Edge'
    : /Chrome\//i.test(ua) && !/Edg\//i.test(ua)
      ? 'Chrome'
      : /Firefox\//i.test(ua)
        ? 'Firefox'
        : /Safari\//i.test(ua) && !/Chrome\//i.test(ua)
          ? 'Safari'
          : 'Browser';

  const os = /iPhone|iPad|iPod/i.test(ua)
    ? 'iOS'
    : /Android/i.test(ua)
      ? 'Android'
      : /Mac OS X/i.test(ua)
        ? 'macOS'
        : /Windows/i.test(ua)
          ? 'Windows'
          : /Linux/i.test(ua)
            ? 'Linux'
            : 'Other OS';

  return `${browser} · ${os}`;
}

export async function recordLoginAttempt(user: User): Promise<void> {
  const email = (user.email ?? '').trim().slice(0, LOGIN_ATTEMPT_CONSTRAINTS.emailMax);
  if (!email || !LEAD_CONSTRAINTS.emailPattern.test(email)) {
    return;
  }

  const uid = user.uid.trim().slice(0, LOGIN_ATTEMPT_CONSTRAINTS.uidMax);
  const displayName = (user.displayName ?? '')
    .trim()
    .slice(0, LOGIN_ATTEMPT_CONSTRAINTS.displayNameMax);
  const photoURL = (user.photoURL ?? '')
    .trim()
    .slice(0, LOGIN_ATTEMPT_CONSTRAINTS.photoURLMax);
  const providerId = (user.providerData?.[0]?.providerId || 'google.com')
    .trim()
    .slice(0, LOGIN_ATTEMPT_CONSTRAINTS.providerIdMax);
  const hostname =
    typeof window !== 'undefined'
      ? window.location.hostname.slice(0, LOGIN_ATTEMPT_CONSTRAINTS.hostnameMax)
      : '';
  const userAgent =
    typeof navigator !== 'undefined'
      ? navigator.userAgent.slice(0, LOGIN_ATTEMPT_CONSTRAINTS.userAgentMax)
      : '';

  const payload = {
    uid,
    email,
    displayName,
    photoURL,
    emailVerified: user.emailVerified === true,
    authorized: isAuthorizedAdminUser(user),
    providerId,
    hostname,
    userAgent,
    attemptedAt: serverTimestamp(),
    attemptedAtMs: Date.now(),
  };

  try {
    await addDoc(collection(db, LOGIN_ATTEMPTS_COLLECTION), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, LOGIN_ATTEMPTS_COLLECTION);
  }
}

export function subscribeToLoginAttempts(
  onData: (attempts: LoginAttemptRecord[]) => void,
  onError: (message: string) => void,
): () => void {
  if (!isAuthorizedAdminUser(auth.currentUser)) {
    onError('Only the verified admin Gmail account can view login attempts.');
    return () => {};
  }

  const attemptsQuery = query(
    collection(db, LOGIN_ATTEMPTS_COLLECTION),
    orderBy('attemptedAt', 'desc'),
    limit(LOGIN_ATTEMPTS_LIMIT),
  );

  return onSnapshot(
    attemptsQuery,
    (snapshot) => {
      const items = snapshot.docs.map((docSnap) =>
        mapFirestoreLoginAttempt(docSnap.id, docSnap.data()),
      );
      onData(items);
    },
    (error) => {
      const errInfo = buildFirestoreErrorInfo(
        error,
        OperationType.LIST,
        LOGIN_ATTEMPTS_COLLECTION,
      );
      console.error('Firestore Error: ', JSON.stringify(errInfo));
      onError(
        extractFriendlyFirestoreError(
          new Error(JSON.stringify(errInfo)),
          'Unable to load login attempts from Firestore.',
        ),
      );
    },
  );
}

export async function deleteLoginAttempt(id: string): Promise<void> {
  if (!isAuthorizedAdminUser(auth.currentUser)) {
    throw new Error('Only the verified admin Gmail account can delete login logs.');
  }

  const docPath = `${LOGIN_ATTEMPTS_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, LOGIN_ATTEMPTS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
