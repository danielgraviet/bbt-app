import "server-only";
import { getAuth } from "firebase-admin/auth";
import { firebaseAdminApp } from "./firestore";
import type { GoogleIdentity } from "./store";

export function googleWebConfig() {
  const apiKey = process.env.FIREBASE_WEB_API_KEY || process.env.API_KEY;
  const authDomain = process.env.FIREBASE_AUTH_DOMAIN || process.env.AUTH_DOMAIN;
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const appId = process.env.FIREBASE_WEB_APP_ID || process.env.APP_ID;
  if (!apiKey || !authDomain || !projectId || !appId) return null;
  const emulatorHost = process.env.NODE_ENV === "development" && !process.env.VERCEL
    ? process.env.FIREBASE_AUTH_EMULATOR_HOST
    : undefined;
  const googleClientId = !emulatorHost && process.env.FIREBASE_GOOGLE_CLIENT_ID?.trim();
  return { apiKey, authDomain, projectId, appId,
    ...(emulatorHost ? { emulatorHost } : {}),
    ...(googleClientId ? { googleClientId } : {}),
  };
}

export async function exchangeGoogleCredential(credential: string, requestOrigin: string): Promise<string | undefined> {
  const config = googleWebConfig();
  if (!config?.googleClientId) return undefined;

  const url = new URL("https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp");
  url.searchParams.set("key", config.apiKey);
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      postBody: new URLSearchParams({ id_token: credential, providerId: "google.com" }).toString(),
      requestUri: requestOrigin,
      returnSecureToken: true,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (response.status >= 500) throw new Error(`Firebase Google credential exchange failed (${response.status}).`);
  if (!response.ok) return undefined;
  const { idToken } = await response.json();
  return typeof idToken === "string" ? idToken : undefined;
}

export async function verifiedGoogleIdentity(idToken: string): Promise<GoogleIdentity | undefined> {
  const auth = getAuth(firebaseAdminApp());
  try {
    const token = await auth.verifyIdToken(idToken, true);
    if (!token.email_verified || !token.email || token.firebase.sign_in_provider !== "google.com") return undefined;
    const email = token.email.trim().toLowerCase();
    const name = typeof token.name === "string" ? token.name.trim() : "";
    return { uid: token.uid, email, name: (name || email.split("@")[0]).slice(0, 80) };
  } catch (error) {
    const code = (error as { code?: string }).code;
    if (code === "auth/argument-error" || code === "auth/invalid-id-token" || code === "auth/id-token-expired"
      || code === "auth/id-token-revoked" || code === "auth/user-disabled" || code === "auth/user-not-found") return undefined;
    throw error;
  }
}
