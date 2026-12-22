// OWNER: Sakshi — Login errors
// Firebase gives error codes like "auth/invalid-credential".
// This turns them into messages a student can understand.

const MESSAGES = {
  "auth/not-configured": "Firebase is not set up yet. Add the keys to .env.local and restart the app.",
  "auth/invalid-credential": "Wrong email or password.",
  "auth/user-not-found": "Wrong email or password.",
  "auth/wrong-password": "Wrong email or password.",
  "auth/invalid-email": "Please enter a valid email.",
  "auth/email-already-in-use": "This email already has an account. Please log in instead.",
  "auth/weak-password": "Please choose a stronger password.",
  "auth/too-many-requests": "Too many attempts. Please wait a few minutes and try again.",
  "auth/network-request-failed": "No internet connection. Please try again.",
  "auth/popup-closed-by-user": "Google sign-in was closed before it finished.",
  "auth/popup-blocked": "Your browser blocked the Google popup. Allow popups and try again.",
  "auth/unauthorized-domain": "This website is not in Firebase's authorized domains list.",
  "auth/operation-not-allowed": "This sign-in method is not turned on in Firebase.",
};

export function getAuthErrorMessage(error) {
  return MESSAGES[error.code] || "Something went wrong. Please try again.";
}
