import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Map each config field to the environment variable that supplies it, so a
// missing value can be reported by name instead of failing silently.
const ENV_VAR_NAMES = {
  apiKey: 'VITE_FIREBASE_API_KEY',
  authDomain: 'VITE_FIREBASE_AUTH_DOMAIN',
  projectId: 'VITE_FIREBASE_PROJECT_ID',
  storageBucket: 'VITE_FIREBASE_STORAGE_BUCKET',
  messagingSenderId: 'VITE_FIREBASE_MESSAGING_SENDER_ID',
  appId: 'VITE_FIREBASE_APP_ID'
};

export const missingFirebaseEnvVars = Object.keys(firebaseConfig)
  .filter((key) => !firebaseConfig[key])
  .map((key) => ENV_VAR_NAMES[key]);

export const isFirebaseConfigured = missingFirebaseEnvVars.length === 0;

// Fail soft: a missing or invalid Firebase config must never throw at module
// scope. Previously getAuth() threw "auth/invalid-api-key" here when the
// VITE_FIREBASE_* variables were unset, which killed the whole import chain
// and left the page blank. Now the app still renders, auth/db stay null, and
// the UI can show a visible configuration warning instead.
let app = null;
let auth = null;
let db = null;
let googleProvider = null;
export let firebaseInitError = null;

if (isFirebaseConfigured) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    googleProvider = new GoogleAuthProvider();
  } catch (error) {
    firebaseInitError = error;
    console.error('FinMate: Firebase failed to initialise:', error);
  }
} else {
  console.error(
    'FinMate: Firebase configuration is missing. Set these environment variables: ' +
      missingFirebaseEnvVars.join(', ')
  );
}

export { auth, db, googleProvider };
export default app;
