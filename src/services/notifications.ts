import {
  loadNotificationPreferences,
  saveNotificationPreferences,
  type NotificationPreferences,
} from '../storage/localStorage';

export type { NotificationPreferences };

export interface TestNotificationResult {
  bannerMessage: string;
  browserStatus: 'sent' | 'denied' | 'unsupported';
  timestamp: string;
}

export function getNotificationConfig(): NotificationPreferences {
  return loadNotificationPreferences();
}

export function updateNotificationConfig(prefs: NotificationPreferences): void {
  saveNotificationPreferences(prefs);
}

export async function triggerTestNotification(
  prefs: NotificationPreferences
): Promise<TestNotificationResult> {
  const bannerMessage = 'Test Notification: Alerts are working!';
  const timestamp = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  if (typeof window === 'undefined' || !('Notification' in window)) {
    return {
      bannerMessage,
      browserStatus: 'unsupported',
      timestamp,
    };
  }

  let permission = window.Notification.permission;
  if (permission === 'default') {
    try {
      permission = await window.Notification.requestPermission();
    } catch {
      permission = 'denied';
    }
  }

  if (permission === 'granted') {
    try {
      new window.Notification('PulseApp Alert', {
        body: `${bannerMessage} (${prefs.frequency === 'instant' ? 'Instant mode' : 'Daily digest'})`,
        tag: 'pulseapp-test-notification',
      });
      return {
        bannerMessage,
        browserStatus: 'sent',
        timestamp,
      };
    } catch {
      return {
        bannerMessage,
        browserStatus: 'unsupported',
        timestamp,
      };
    }
  }

  return {
    bannerMessage,
    browserStatus: 'denied',
    timestamp,
  };
}
