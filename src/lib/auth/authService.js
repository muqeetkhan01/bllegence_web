import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import {
  auth,
  authPersistenceReady,
  db,
  signInWithCredentials,
  signOutCurrentUser,
} from "./firebaseClient";
import { ROLE_HOME_PATHS } from "./constants.mjs";

function notifyAuthProfileChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("authProfileChanged"));
  }
}

export function subscribeToAuth(callback) {
  let unsubscribe = () => {};
  let cancelled = false;

  authPersistenceReady.finally(() => {
    if (cancelled) return;
    unsubscribe = onAuthStateChanged(auth, callback);
  });

  return () => {
    cancelled = true;
    unsubscribe();
  };
}

export async function getUserProfile(uid) {
  if (!uid) return null;
  const snapshot = await getDoc(doc(db, "users", uid));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function resolveCurrentUserProfile(user = auth.currentUser) {
  if (!user) return null;
  return getUserProfile(user.uid);
}

export async function loginWithEmail({ email, password, expectedRole }) {
  const credential = await signInWithCredentials(email.trim(), password);
  const profile = await resolveCurrentUserProfile(credential.user);

  if (!profile) {
    await signOutCurrentUser();
    throw new Error("This account is not registered in CharacterED yet.");
  }

  if (expectedRole && profile.role !== expectedRole) {
    await signOutCurrentUser();
    throw new Error("This account does not match the selected role.");
  }

  localStorage.setItem("userRole", profile.role);
  localStorage.setItem("authUserProfile", JSON.stringify(profile));
  notifyAuthProfileChanged();

  return {
    credential,
    profile,
    homePath: ROLE_HOME_PATHS[profile.role] || "/",
  };
}

export async function logout() {
  localStorage.removeItem("userRole");
  localStorage.removeItem("authUserProfile");
  notifyAuthProfileChanged();
  if (auth.currentUser) {
    await signOutCurrentUser();
  }
}

export function getCachedProfile() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("authUserProfile");
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
