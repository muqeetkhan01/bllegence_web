"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  getCachedProfile,
  logout,
  resolveCurrentUserProfile,
  subscribeToAuth,
} from "@/lib/auth/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [profile, setProfile] = useState(() =>
    typeof window === "undefined" ? null : getCachedProfile()
  );
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    return subscribeToAuth(async (user) => {
      setFirebaseUser(user);
      setAuthError("");

      if (!user) {
        setProfile(null);
        setIsAuthLoading(false);
        return;
      }

      try {
        const resolvedProfile = await resolveCurrentUserProfile(user);
        setProfile(resolvedProfile);
        if (resolvedProfile) {
          localStorage.setItem("userRole", resolvedProfile.role);
          localStorage.setItem("authUserProfile", JSON.stringify(resolvedProfile));
        }
      } catch (error) {
        setAuthError(error.message || "Unable to load your account.");
      } finally {
        setIsAuthLoading(false);
      }
    });
  }, []);

  const value = useMemo(
    () => ({
      firebaseUser,
      profile,
      isAuthLoading,
      authError,
      logout,
      setProfile,
    }),
    [authError, firebaseUser, isAuthLoading, profile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
