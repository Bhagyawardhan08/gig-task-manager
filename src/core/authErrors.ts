/**
 * Maps Firebase Auth error codes to short, user-friendly messages.
 * Firebase's own message looks like "Firebase: Error (auth/invalid-credential)."
 * which is not something we want to show in the UI.
 */
const AUTH_ERROR_MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/user-not-found': 'No account found with this email.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Password is too weak. Use at least 6 characters.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/too-many-requests': 'Too many attempts. Please try again in a few minutes.',
  'auth/network-request-failed': 'No internet connection. Please check your network.',
  'auth/operation-not-allowed': 'Email/password sign-in is not enabled.',
};

export const getAuthErrorMessage = (err: any, fallback: string): string => {
  const code: string | undefined = err?.code;
  if (code && AUTH_ERROR_MESSAGES[code]) return AUTH_ERROR_MESSAGES[code];
  return fallback;
};