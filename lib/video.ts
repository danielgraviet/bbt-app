/** Limits for client videos to their coach (form checks). Shared by the browser and the server. */
export const videoMaxBytes = 100 * 1024 * 1024;
export const videoMaxSeconds = 60;
/** Videos are deleted from storage this many days after upload (a bucket lifecycle rule). */
export const videoKeepDays = 90;
export const videoNoteMax = 500;

/** What a message says about its video. url is a short-lived link to play it; expired is set once the file is gone. */
export type MessageVideo = { exercise?: string; day_name?: string; duration?: number; url?: string; expired?: boolean };

export const videoMegabytes = (bytes: number) => `${Math.max(1, Math.round(bytes / 1024 / 1024))} MB`;
export const videoLength = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;
