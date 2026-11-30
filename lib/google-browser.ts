import { getApps, initializeApp } from "@firebase/app";
import {
  browserPopupRedirectResolver, connectAuthEmulator, GoogleAuthProvider,
  inMemoryPersistence, initializeAuth, signInWithCredential, signInWithPopup, signOut, type Auth,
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

function googleAuth(config: GoogleConfig) {
  if (!auth) {
    const { emulatorHost, googleClientId, ...settings } = config;
    const app = getApps().find((candidate) => candidate.name === "bbt-google") ?? initializeApp(settings, "bbt-google");
    auth = initializeAuth(app, {
      persistence: inMemoryPersistence,
      popupRedirectResolver: googleClientId ? undefined : browserPopupRedirectResolver,
    });
    if (emulatorHost) connectAuthEmulator(auth, `http://${emulatorHost}`, { disableWarnings: true });
  }
  return auth;
}

export async function googleSignIn(config: GoogleConfig, googleIdToken?: string) {
  const auth = googleAuth(config);
  let result;
  if (googleIdToken) {
    result = await signInWithCredential(auth, GoogleAuthProvider.credential(googleIdToken));
  } else {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    result = await signInWithPopup(auth, provider, browserPopupRedirectResolver);
  }
  try {
    return await result.user.getIdToken();
  } finally {
    await signOut(auth);
  }
}
