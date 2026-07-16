import { initializeApp, getApps, getApp, deleteApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyBSZOAjXTZroHN1E7UpP7-Hl05AdcD6NII",
  authDomain: "bllegance-app.firebaseapp.com",
  projectId: "bllegance-app",
  storageBucket: "bllegance-app.firebasestorage.app",
  messagingSenderId: "110040733964",
  appId: "1:110040733964:web:946da8bfcb64637ae39129",
  measurementId: "G-MQY7YNB4SC",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export async function createAuthUserWithoutSwitchingSession(email, password) {
  const secondaryApp = initializeApp(firebaseConfig, `secondary-${crypto.randomUUID()}`);
  const secondaryAuth = getAuth(secondaryApp);

  try {
    const credential = await createUserWithEmailAndPassword(
      secondaryAuth,
      email,
      password
    );
    await signOut(secondaryAuth);
    return credential.user;
  } finally {
    await deleteApp(secondaryApp);
  }
}

export async function signInWithCredentials(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signOutCurrentUser() {
  return signOut(auth);
}
