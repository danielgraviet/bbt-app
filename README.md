# Barbell Therapy

A mobile-friendly coaching website built with Next.js, TypeScript, and Cloud Firestore.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. With the local development database, enter `admin` to open the coach dashboard without a password. To create a coach account with a password, use the setup key in `.env.local` before first signing in as admin. Without a Firebase project configured, local development keeps its data under `.bbt-data/`. The password-free admin shortcut works only in development on loopback with that embedded database. With Cloud Firestore configured, run `npm run dev:demo` to use the embedded demo data separately at http://127.0.0.1:3001.

### Coach and client walkthrough

1. In **Clients**, open **Invite a client**, enter their email, and share the invitation link. The client opens it and sets a password. For a local walkthrough as `admin`, **Add client manually** creates a demo client with only a name.
2. Select the client. Under **Assign training**, pick a saved program, or choose **Create a workout** or **Create a program**, then **Save and assign**. Editing a program template affects future assignments. Clients keep the version originally assigned to them.
3. On the client’s **Training** page, select **Start workout** to record assigned sets, or **Log your own workout** to add exercises and sets from scratch. Enter weight, reps, and optional RPE for each set. Use zero for a bodyweight set. A partially logged assigned workout can be resumed.
4. Use **Review** on the coach’s client page to see sets and estimated one-rep max. Recent exercise history is available from **Exercises** and beside each exercise during logging. Both accounts can send messages under **Check-ins**.
5. For a local demo client, **Open client view** switches into the training experience and **Back to coach view** returns to the selected client.

## Use Cloud Firestore

1. Create a Firebase project and create its default **Cloud Firestore** database in Production mode.
2. Apply the rules and indexes from this repo to that project with `firebase deploy --only firestore --project YOUR_PROJECT_ID`. The Firestore rules deny direct browser access. Next.js handles all reads and writes through the Firebase Admin SDK.
3. Set `FIREBASE_PROJECT_ID` and `FIREBASE_SERVICE_ACCOUNT_JSON` on the server. The latter is the service account JSON for the project. Keep it in server-side environment settings. The Firebase web app configuration (API key, auth domain, app ID, and project ID) identifies the project for a browser SDK. Server access requires a service account or Google Application Default Credentials.
4. Deploy the repo as a Next.js project on Vercel. Set `BBT_SETUP_KEY` to a long random secret, use it to register the coach through the site, then remove the key and redeploy. For a proxy that changes the request origin, set `BBT_ORIGIN` to the public origin.

Cloud Firestore has a free quota for one database per project. Local embedded data remains in `.bbt-data/` when switching to Firestore. Firestore starts with its own accounts and records. Use a separate Firebase project for previews that need writable test data.

To test Firestore without a cloud project, run `firebase emulators:start --only firestore --project demo-bbt` and set `FIREBASE_PROJECT_ID=demo-bbt` and `FIRESTORE_EMULATOR_HOST=127.0.0.1:8080` for the local Next.js server. Register a coach using the setup key in this mode.

This MVP supports one coach and multiple invited clients. Invitation links are shared manually. Check-ins are stored in the app and can be refreshed on demand.

## iOS integration

The web UI calls JSON endpoints under `/api/v1`. To obtain a bearer token from `login` or `register`, a native client should send the `X-BBT-Auth: token` header. Subsequent requests use `Authorization: Bearer <token>`. The web app uses an HTTP-only session cookie. Roles and client access are checked by the server.

The exercise list, logged-set types, and RPE-adjusted Epley calculation live in `lib/training.ts` and can be shared with a future Expo project.
