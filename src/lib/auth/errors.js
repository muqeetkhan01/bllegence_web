const firebaseAuthMessages = {
  "auth/invalid-credential": "The email or password is incorrect.",
  "auth/user-not-found": "No account was found for this email.",
  "auth/wrong-password": "The email or password is incorrect.",
  "auth/email-already-in-use": "An account already exists for this email.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/network-request-failed": "Network connection failed. Please try again.",
};

export function friendlyAuthError(error) {
  if (!error) return "Something went wrong. Please try again.";
  return firebaseAuthMessages[error.code] || error.message || "Something went wrong. Please try again.";
}
