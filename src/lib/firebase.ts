// Firebase client initialisation.
// Config comes from VITE_* env vars (see .env.example). The client config is
// safe to expose in the browser — access is governed by Firestore security
// rules (public read of content + create enquiries; admin-only writes/reads).
//
// Until real keys are present the app runs on mock data (see src/data/mock.ts),
// so the site is fully browsable before Firebase is connected.
import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

/** True when a real Firebase project is configured. */
export const firebaseEnabled = Boolean(
  config.apiKey && config.projectId && !config.apiKey.startsWith('your-'),
);

let app: FirebaseApp | undefined;
let authInstance: Auth | undefined;
let dbInstance: Firestore | undefined;

if (firebaseEnabled) {
  app = initializeApp(config);
  authInstance = getAuth(app);
  dbInstance = getFirestore(app);
}

export const auth = authInstance;
export const db = dbInstance;
export { app };
