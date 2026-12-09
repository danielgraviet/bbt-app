import "server-only";
import { getStorage } from "firebase-admin/storage";
import { firebaseAdminApp } from "./firestore";
import { videoKeepDays, videoMaxBytes } from "./video";

/**
 * Client videos live in the project's Firebase Storage bucket under videos/<client>/<video id>.
 * Nobody reads or writes the bucket directly: the server checks who is asking, then hands out short-lived signed links,
 * so the default "deny everything" Storage rules stay in place.
 */
const uploadMinutes = 30;
const playHours = 6;

export class VideoStorageError extends Error {}

function bucketName() {
  const configured = process.env.FIREBASE_STORAGE_BUCKET?.trim();
  if (configured) return configured.replace(/^gs:\/\//, "");
  // Buckets made from the Firebase console since late 2024 use this name; older projects use <project>.appspot.com.
  return `${process.env.FIREBASE_PROJECT_ID}.firebasestorage.app`;
}

function bucket() {
  return getStorage(firebaseAdminApp()).bucket(bucketName());
}

let setupDone: Promise<void> | undefined;

/**
 * Makes sure the bucket lets browsers upload with a signed link (CORS) and deletes videos after videoKeepDays.
 * Runs once per server instance and only changes the bucket when a rule is missing.
 */
export function ensureVideoBucket() {
  setupDone ??= (async () => {
    const target = bucket();
    let metadata;
    try {
      [metadata] = await target.getMetadata();
    } catch (error) {
      const code = (error as { code?: number }).code;
      throw new VideoStorageError(code === 404
        ? `Video storage is not set up yet: the bucket ${target.name} was not found.`
        : `Video storage is not reachable (${code ?? "unknown error"}).`);
    }
    const cors = metadata.cors ?? [];
    const hasCors = cors.some((rule) => rule.method?.includes("PUT") && rule.origin?.includes("*"));
    const rules = metadata.lifecycle?.rule ?? [];
    const hasLifecycle = rules.some((rule) => rule.action?.type === "Delete"
      && rule.condition?.age === videoKeepDays && rule.condition?.matchesPrefix?.includes("videos/"));
    if (hasCors && hasLifecycle) return;
    try {
      await target.setMetadata({
        ...(hasCors ? {} : { cors: [...cors, {
          origin: ["*"], method: ["PUT", "GET", "HEAD"],
          responseHeader: ["Content-Type", "x-goog-content-length-range"], maxAgeSeconds: 3600,
        }] }),
        ...(hasLifecycle ? {} : { lifecycle: { rule: [...rules,
          { action: { type: "Delete" }, condition: { age: videoKeepDays, matchesPrefix: ["videos/"] } }] } }),
      });
    } catch (error) {
      throw new VideoStorageError(`Video storage needs its upload settings added (${(error as { code?: number }).code ?? "unknown error"}).`);
    }
  })().catch((error) => {
    setupDone = undefined;
    throw error;
  });
  return setupDone;
}

export const videoPath = (client: string, id: string) => `videos/${client}/${id}`;

/** A link the browser can PUT the file to for the next half hour. The size cap is part of the signature. */
export async function videoUploadUrl(path: string, contentType: string) {
  await ensureVideoBucket();
  const [url] = await bucket().file(path).getSignedUrl({
    version: "v4", action: "write", expires: Date.now() + uploadMinutes * 60_000, contentType,
    extensionHeaders: { "x-goog-content-length-range": `0,${videoMaxBytes}` },
  });
  return { url, headers: { "Content-Type": contentType, "x-goog-content-length-range": `0,${videoMaxBytes}` } };
}

/** Size and type of an uploaded video, or undefined when no upload arrived. */
export async function uploadedVideo(path: string) {
  try {
    const [metadata] = await bucket().file(path).getMetadata();
    return { size: Number(metadata.size ?? 0), contentType: metadata.contentType ?? "" };
  } catch (error) {
    if ((error as { code?: number }).code === 404) return undefined;
    throw error;
  }
}

export async function deleteVideo(path: string) {
  await bucket().file(path).delete({ ignoreNotFound: true });
}

/** A link to play the video for the next few hours. Signing happens locally, so this is cheap per message. */
export async function videoPlayUrl(path: string) {
  const [url] = await bucket().file(path).getSignedUrl({ version: "v4", action: "read", expires: Date.now() + playHours * 3_600_000 });
  return url;
}
