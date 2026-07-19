import type { SavedGameMeta } from '../types';

/**
 * Reminders for unfinished games.
 *
 * A browser page can only show notifications while it is open somewhere
 * (foreground or background tab), so the strategy is layered:
 *  1. While the tab is open but hidden mid-game, schedule a browser
 *     notification nudging the player back.
 *  2. Whenever the app loads, any unfinished game older than a day is
 *     surfaced as a prominent in-app "welcome back" reminder.
 */

const REMINDER_DELAY_MS = 30 * 60 * 1000; // nudge after 30 min away
const STALE_GAME_MS = 24 * 60 * 60 * 1000; // in-app reminder after 1 day

let pendingTimer: ReturnType<typeof setTimeout> | null = null;

export function notificationsSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function notificationPermission(): NotificationPermission | 'unsupported' {
  return notificationsSupported() ? Notification.permission : 'unsupported';
}

export async function requestNotificationPermission(): Promise<boolean> {
  if (!notificationsSupported()) return false;
  if (Notification.permission === 'granted') return true;
  if (Notification.permission === 'denied') return false;
  try {
    return (await Notification.requestPermission()) === 'granted';
  } catch {
    return false;
  }
}

/** Call when the player hides the tab mid-game. */
export function scheduleAwayReminder(courseTitle: string, percent: number): void {
  cancelAwayReminder();
  if (!notificationsSupported() || Notification.permission !== 'granted') return;
  pendingTimer = setTimeout(() => {
    if (document.visibilityState === 'visible') return;
    try {
      new Notification('🗡️ Your quest awaits!', {
        body: `You're ${percent}% through "${courseTitle}". Jump back in and pick up right where you stopped.`,
        tag: 'questacademy-reminder',
      });
    } catch {
      // Some browsers require a service worker; in-app reminders still cover it.
    }
  }, REMINDER_DELAY_MS);
}

/** Call when the player returns to the tab. */
export function cancelAwayReminder(): void {
  if (pendingTimer !== null) {
    clearTimeout(pendingTimer);
    pendingTimer = null;
  }
}

/** Unfinished games that deserve a "welcome back" banner on app load. */
export function staleUnfinishedGames(metas: SavedGameMeta[]): SavedGameMeta[] {
  const now = Date.now();
  return metas.filter((m) => !m.completed && now - m.lastPlayedAt > STALE_GAME_MS);
}

export function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? 'yesterday' : `${days} days ago`;
}
