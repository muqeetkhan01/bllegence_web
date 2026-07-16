"use client";

import { AuthProvider } from "./AuthProvider";

export default function ClientProviders({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
