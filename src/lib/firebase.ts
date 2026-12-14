import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  browserSessionPersistence,
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  type Auth,
} from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { PROFILE } from '../data/portfolioData';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() || '',
};

const databaseId = import.meta.env.VITE_FIREBASE_DATABASE_ID?.trim() || '';

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId,
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  void setPersistence(auth, browserSessionPersistence).catch(() => {
    // Fallback to default Firebase persistence if session persistence is restricted
  });
  db = databaseId ? getFirestore(app, databaseId) : getFirestore(app);
}

export const ADMIN_EMAILS: string[] = (
  import.meta.env.VITE_ADMIN_EMAILS?.trim() || PROFILE.email
)
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
  ...(ADMIN_EMAILS.length === 1 ? { login_hint: ADMIN_EMAILS[0] } : {}),
});

export function isAuthorizedAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.trim().toLowerCase());
}

export const firebaseProjectId = firebaseConfig.projectId;

export { app, auth, db };
