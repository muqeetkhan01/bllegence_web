import fs from "node:fs";
import { applicationDefault, cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

const projectId = process.env.FIREBASE_PROJECT_ID || "bllegance-app";
const missingCredentialMessage =
  "Firebase Admin credentials are not configured. Add FIREBASE_SERVICE_ACCOUNT_KEY, FIREBASE_CLIENT_EMAIL/FIREBASE_PRIVATE_KEY, or GOOGLE_APPLICATION_CREDENTIALS in bllegence_web/.env.local.";

function privateKey() {
  return process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
}

function credential() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    return cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY));
  }

  if (process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
    return cert({
      projectId,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: privateKey(),
    });
  }

  if (
    !process.env.GOOGLE_APPLICATION_CREDENTIALS ||
    fs.existsSync(process.env.GOOGLE_APPLICATION_CREDENTIALS)
  ) {
    return applicationDefault();
  }

  return null;
}

const firebaseCredential = credential();
const firebaseApp = getApps()[0] || (
  firebaseCredential
    ? initializeApp({
        credential: firebaseCredential,
        projectId,
      })
    : null
);

export function assertFirebaseAdminReady() {
  if (!firebaseCredential || !firebaseApp) {
    throw new Error(missingCredentialMessage);
  }
}

export const adminAuth = firebaseApp ? getAuth(firebaseApp) : null;
export const adminDb = firebaseApp ? getFirestore(firebaseApp) : null;
export { FieldValue };
