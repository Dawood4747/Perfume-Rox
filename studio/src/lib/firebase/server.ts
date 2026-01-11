
// This file is no longer used for authentication but may be used for other Firebase services in the future.
import 'server-only';
import { getApp, getApps, initializeApp, cert, App } from 'firebase-admin/app';
import { config } from './config';

let app: App | undefined;

if (config.hasServerConfig) {
    try {
        if (getApps().length === 0) {
            app = initializeApp({
                credential: cert(config.serviceAccount!),
            });
        } else {
            app = getApp();
        }
    } catch (e) {
        console.error('Firebase Admin SDK initialization error:', e);
        // Set app to undefined if initialization fails
        app = undefined;
    }
} else {
    console.warn("Firebase server credentials are not configured. Server-side Firebase features will be disabled.");
}

export const firebaseAdminApp = app;
