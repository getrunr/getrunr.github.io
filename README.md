# getrunr.github.io

Website of Runr: https://getrunr.github.io (English at `/`, Spanish at `/es/`).

- Analytics: add these variables to the `github-pages` environment (Settings → Environments), then re-run the deploy: `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_APP_ID`, `FIREBASE_MEASUREMENT_ID`. Without them there is no tracking and no cookie banner.
- The legal pages take `LEGAL_OWNER` and `CONTACT_EMAIL` from the same environment. Both are shown publicly.
- `src/pages.json`: pages and their titles. `src/content.ts` and `src/subpages.ts`: the copy.
- `npm run dev` to work on it, `npm run build` to build. Every push to `main` publishes.
- Google Search Console: set `GOOGLE_SITE_VERIFICATION` (the `content` value of its HTML tag) in the `github-pages` environment.
