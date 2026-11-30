import { getApps, initializeApp } from "@firebase/app";
import {
  browserPopupRedirectResolver, connectAuthEmulator, GoogleAuthProvider,
  inMemoryPersistence, initializeAuth, signInWithPopup, signOut, type Auth,
} from "@firebase/auth";

export type GoogleConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
  googleClientId?: string;
  emulatorHost?: string;
};

let auth: Auth | undefined;

export async function googleSignIn(config: GoogleConfig) {
  if (!auth) {
    const { emulatorHost, googleClientId, ...settings } = config;
    const app = getApps().find((candidate) => candidate.name === "bbt-google") ?? initializeApp(settings, "bbt-google");
    auth = initializeAuth(app, {
      persistence: inMemoryPersistence,
      popupRedirectResolver: browserPopupRedirectResolver,
    });
    if (emulatorHost) connectAuthEmulator(auth, `http://${emulatorHost}`, { disableWarnings: true });
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const result = await signInWithPopup(auth, provider);
  try {
    return await result.user.getIdToken();
  } finally {
    await signOut(auth);
  }
}
