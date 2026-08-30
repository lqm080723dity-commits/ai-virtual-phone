"use client";

// Tracks when the user last completed a *local* export (download / share-sheet
// save), separate from lib/cloud-backup's own "lastCreatedAt" (that one only
// applies once a Supabase target is configured). New key, never touched by
// any existing feature, so it can't collide with or shadow prior data.
const LAST_LOCAL_BACKUP_KEY = "ai_phone_last_local_backup_at_v1";
export const LOCAL_BACKUP_UPDATED_EVENT = "local-backup-updated";

export function getLastLocalBackupAt(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(LAST_LOCAL_BACKUP_KEY);
  } catch {
    return null;
  }
}

/** Call once a local export has actually been saved/shared (not just generated). */
export function recordLocalBackupCompleted(at: string = new Date().toISOString()): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LAST_LOCAL_BACKUP_KEY, at);
  } catch {
    return;
  }
  window.dispatchEvent(new CustomEvent(LOCAL_BACKUP_UPDATED_EVENT, { detail: at }));
}
