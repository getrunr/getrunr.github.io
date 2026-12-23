// Site settings.

// Set at build time from the variables of the repository's `github-pages` environment
// (or a local .env.local). They are public by design: every visitor's browser receives them.
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

// Shown on the Privacy, Terms and Support pages.
export const legal = {
  owner: import.meta.env.VITE_LEGAL_OWNER,
  email: import.meta.env.VITE_CONTACT_EMAIL,
  updated: '2026-12-23',
}

export const APP_STORE_URL = 'https://apps.apple.com/app/id1627313100'
export const APPLE_EULA_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
