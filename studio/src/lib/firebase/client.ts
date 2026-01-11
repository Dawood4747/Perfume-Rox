
// This file is no longer used for authentication but may be used for other Firebase services in the future.
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { config } from './config';

let app: FirebaseApp | undefined;

// This check is to prevent client-side errors if Firebase is not configured.
if (config.hasClientConfig) {
  if (getApps().length === 0) {
    app = initializeApp(config.firebaseConfig);
  } else {
    app = getApp();
  }
}

export const firebaseApp = app;
