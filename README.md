# Barbell Therapy

A mobile-friendly coaching app built with Next.js, Firebase Authentication, and Cloud Firestore.

## Accounts and coaching

Everyone uses **Continue with Google**. The server uses the verified Google email to check the case-insensitive `BBT_COACH_EMAILS` allowlist, plus coaches added in `lib/coach-allowlist.ts` (stored as SHA-256 hashes of the lowercased email). An email on either list opens the coach dashboard. All other emails open Training. A returning user gets the same account and workout history. Existing BBT records are retained when the verified Google email matches the old account email.

A user can log workouts immediately. To receive programs and send check-ins, they choose a coach in **Training → Connect with a coach**. Each coach sees the clients who have connected to them. Coaches appear in the picker after their first Google sign-in.

A coach can also add a client under **Clients → Add a client** with a name and email. If that email already has an account with no coach, the client is linked right away. Otherwise the invite waits in `clientInvites` (keyed by a hash of the email) and the client is linked to that coach the first time they sign in with Google using that email. The app does not send email itself: the coach sends the invite from their own email app or copies the invite text.

## Run locally or deploy

1. Enable **Google** in Firebase Authentication and add the deployment’s domain and `localhost` to the authorized domains. Create a default Cloud Firestore database in Production mode. Use the repo’s Firestore rules and indexes. They keep direct database access private.
2. Set `FIREBASE_PROJECT_ID`, `FIREBASE_WEB_API_KEY`, `FIREBASE_AUTH_DOMAIN`, and `FIREBASE_WEB_APP_ID` using the Firebase web app configuration. Set `BBT_COACH_EMAILS` to a comma-separated list of approved emails.
3. On Vercel, set `FIREBASE_SERVICE_ACCOUNT_JSON` as a secret and set `NODE_OPTIONS=--experimental-require-module` so the Firebase Admin authentication dependencies load in the Node function runtime. For local development, use it or set `GOOGLE_APPLICATION_CREDENTIALS` to the path of a service-account JSON file outside the repo.
4. Locally, use Node.js 22 or later, then run `npm ci` and `npm run dev`. Open http://localhost:3000. On Vercel, redeploy after changing environment settings.

The browser can see the Firebase web configuration. The service account and coach allowlist stay on the server. Password and setup-key sessions from older versions are retired. Embedded demo data remains in the local `.bbt-data/` directory.

Set `FIREBASE_GOOGLE_CLIENT_ID` to the Firebase project's Google **web OAuth client ID** to use full-page Google sign-in. In Google Cloud, add the site origin to **Authorized JavaScript origins** and the site's absolute `/api/v1/google-callback` URL to **Authorized redirect URIs**, then redeploy. Register both URLs for each origin where you enable this mode. Google posts the credential to the app, which exchanges it with Firebase and returns the user to the dashboard. [Google sign-in setup guide](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid)

## Firebase emulator

Run `firebase emulators:start --only auth,firestore --project demo-bbt`. In a separate terminal, set `FIREBASE_PROJECT_ID=demo-bbt`, `FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099`, and `FIRESTORE_EMULATOR_HOST=127.0.0.1:8080` before running the dev server. Use test web-config values and a test coach allowlist.

## Future iOS app

Exchange a Firebase ID token from Google sign-in at `POST /api/v1/login`. Send `X-BBT-Auth: token` for a bearer token response. Subsequent requests use `Authorization: Bearer <token>`. The web app uses an HTTP-only cookie. Shared training logic is in `lib/training.ts`.
