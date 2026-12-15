import { PULSE_ITEMS, type PulseItem } from '../data/items';

export const FAVORITES_KEY = 'pulse_favorites';
export const SETTINGS_KEY = 'pulse_settings';
export const NOTIFICATIONS_KEY = 'pulse_notifications';
export const USERS_KEY = 'pulse_users';
export const SESSION_KEY = 'pulse_session';

export interface UserSettings {
  darkMode: boolean;
  localSync: boolean;
  autoRefresh: boolean;
}

export interface NotificationPreferences {
  pushEnabled: boolean;
  frequency: 'instant' | 'daily';
}

export interface PulseUser {
  username: string;
  email: string;
  password: string;
}

export interface UserSession {
  username: string;
  email: string;
}

const DEFAULT_SETTINGS: UserSettings = {
  darkMode: false,
  localSync: true,
  autoRefresh: true,
};

const DEFAULT_NOTIFICATIONS: NotificationPreferences = {
  pushEnabled: true,
  frequency: 'instant',
};

const SEEDED_USERS: PulseUser[] = [
  {
    username: 'Alex Rivera',
    email: 'alex.rivera@pulseapp.io',
    password: 'password123',
  },
  {
    username: 'Reserved Account',
    email: 'taken@pulseapp.io',
    password: 'password123',
  },
];

// Default seeded favorites match Screen 5 while leaving Cloud Sync Engine unsaved
// so users can immediately test "Save to Favorites" on Screen 4.
const DEFAULT_FAVORITES: PulseItem[] = [PULSE_ITEMS[2], PULSE_ITEMS[3]];

export function loadFavorites(): PulseItem[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (raw === null) {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(DEFAULT_FAVORITES));
      return DEFAULT_FAVORITES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveFavorite(item: PulseItem): PulseItem[] {
  const current = loadFavorites();
  if (current.some((fav) => fav.id === item.id)) {
    return current;
  }
  const updated = [item, ...current];
  window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  return updated;
}

export function removeFavorite(itemId: string): PulseItem[] {
  const current = loadFavorites();
  const updated = current.filter((fav) => fav.id !== itemId);
  window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  return updated;
}

export function isFavorite(itemId: string): boolean {
  return loadFavorites().some((fav) => fav.id === itemId);
}

export function loadSettings(): UserSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) {
      return DEFAULT_SETTINGS;
    }
    const parsed = JSON.parse(raw) as Partial<UserSettings>;
    return {
      darkMode: typeof parsed.darkMode === 'boolean' ? parsed.darkMode : DEFAULT_SETTINGS.darkMode,
      localSync: typeof parsed.localSync === 'boolean' ? parsed.localSync : DEFAULT_SETTINGS.localSync,
      autoRefresh: typeof parsed.autoRefresh === 'boolean' ? parsed.autoRefresh : DEFAULT_SETTINGS.autoRefresh,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: UserSettings): void {
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadNotificationPreferences(): NotificationPreferences {
  try {
    const raw = window.localStorage.getItem(NOTIFICATIONS_KEY);
    if (!raw) {
      return DEFAULT_NOTIFICATIONS;
    }
    const parsed = JSON.parse(raw) as Partial<NotificationPreferences>;
    return {
      pushEnabled:
        typeof parsed.pushEnabled === 'boolean'
          ? parsed.pushEnabled
          : DEFAULT_NOTIFICATIONS.pushEnabled,
      frequency: parsed.frequency === 'daily' ? 'daily' : 'instant',
    };
  } catch {
    return DEFAULT_NOTIFICATIONS;
  }
}

export function saveNotificationPreferences(prefs: NotificationPreferences): void {
  window.localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(prefs));
}

export function loadRegisteredUsers(): PulseUser[] {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (raw === null) {
      window.localStorage.setItem(USERS_KEY, JSON.stringify(SEEDED_USERS));
      return SEEDED_USERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEEDED_USERS;
  } catch {
    return SEEDED_USERS;
  }
}

export function registerUser(
  username: string,
  email: string,
  password: string
): { ok: true; user: UserSession } | { ok: false; error: string } {
  const trimmedUsername = username.trim();
  const normalizedEmail = email.trim().toLowerCase();

  if (!trimmedUsername || !normalizedEmail || !password) {
    return { ok: false, error: 'All fields are required. Please fill in username, email, and password.' };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters long.' };
  }

  const users = loadRegisteredUsers();
  const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
  if (exists) {
    return {
      ok: false,
      error: `Email "${normalizedEmail}" is already registered. Please log in instead.`,
    };
  }

  const newUser: PulseUser = {
    username: trimmedUsername,
    email: normalizedEmail,
    password,
  };
  const updatedUsers = [...users, newUser];
  window.localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

  const session: UserSession = { username: newUser.username, email: newUser.email };
  saveSession(session);
  return { ok: true, user: session };
}

export function authenticateUser(
  email: string,
  password: string
): { ok: true; user: UserSession } | { ok: false; error: string } {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail || !password) {
    return { ok: false, error: 'Please enter both your email address and password.' };
  }

  const users = loadRegisteredUsers();
  const matched = users.find((u) => u.email.toLowerCase() === normalizedEmail);
  if (!matched) {
    return {
      ok: false,
      error: `No account registered with "${normalizedEmail}". Please sign up first.`,
    };
  }

  if (matched.password !== password) {
    return { ok: false, error: 'Incorrect password. Please check your credentials and try again.' };
  }

  const session: UserSession = { username: matched.username, email: matched.email };
  saveSession(session);
  return { ok: true, user: session };
}

export function loadSession(): UserSession | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserSession>;
    if (parsed.email && parsed.username) {
      return { username: parsed.username, email: parsed.email };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveSession(session: UserSession): void {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  window.localStorage.removeItem(SESSION_KEY);
}
