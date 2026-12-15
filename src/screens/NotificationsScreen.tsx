import { useState } from 'react';
import { ScreenLabelBar } from '../components/ScreenLabelBar';
import {
  getNotificationConfig,
  triggerTestNotification,
  updateNotificationConfig,
  type NotificationPreferences,
  type TestNotificationResult,
} from '../services/notifications';

interface NotificationsScreenProps {
  onBack: () => void;
}

export function NotificationsScreen({ onBack }: NotificationsScreenProps) {
  const [prefs, setPrefs] = useState<NotificationPreferences>(() =>
    getNotificationConfig()
  );
  const [testResult, setTestResult] = useState<TestNotificationResult | null>(
    null
  );
  const [sending, setSending] = useState(false);

  const handleTogglePush = () => {
    const next: NotificationPreferences = {
      ...prefs,
      pushEnabled: !prefs.pushEnabled,
    };
    setPrefs(next);
    updateNotificationConfig(next);
  };

  const handleSelectFrequency = (frequency: 'instant' | 'daily') => {
    const next: NotificationPreferences = {
      ...prefs,
      frequency,
    };
    setPrefs(next);
    updateNotificationConfig(next);
  };

  const handleSendTest = async () => {
    setSending(true);
    try {
      const result = await triggerTestNotification(prefs);
      setTestResult(result);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-light-surface dark:bg-dark-surface min-h-0">
      <ScreenLabelBar label="9. Notifications Screen" />

      {/* Top Notification Alert Banner */}
      {testResult && (
        <div
          role="alert"
          className="mx-4 mt-4 px-4 py-2.5 rounded-md bg-success-container text-on-success-container border border-success flex items-center justify-between gap-2 shrink-0"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
              check_circle
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-[12px] leading-[16px] font-semibold">
                {testResult.bannerMessage}
              </span>
              <span className="text-[11px] leading-[14px] opacity-85">
                {testResult.browserStatus === 'sent'
                  ? `Browser alert dispatched at ${testResult.timestamp}`
                  : `In-app alert triggered at ${testResult.timestamp}`}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTestResult(null)}
            aria-label="Dismiss notification banner"
            className="w-7 h-7 flex items-center justify-center rounded-sm hover:bg-black/10 shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      )}

      {/* Header */}
      <header className="w-full px-4 py-4 bg-light-surface dark:bg-dark-surface flex items-center gap-4 shrink-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-150 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <h1 className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
          Notifications
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4 flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-6">
          {/* Toggle Switch: Enable Push Notifications */}
          <div className="flex items-center justify-between gap-4 p-4 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
            <span className="font-title text-[14px] leading-[18px] tracking-[0.1px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Enable Push Notifications
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={prefs.pushEnabled}
              aria-label="Enable Push Notifications"
              onClick={handleTogglePush}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                prefs.pushEnabled
                  ? 'bg-light-primary dark:bg-dark-primary'
                  : 'bg-light-surface-container-highest dark:bg-dark-surface-container-highest border border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full transition-transform duration-150 ${
                  prefs.pushEnabled
                    ? 'translate-x-6 bg-light-on-primary dark:bg-dark-on-primary'
                    : 'translate-x-1 bg-light-on-surface-variant dark:bg-dark-on-surface-variant'
                }`}
              />
            </button>
          </div>

          {/* Frequency Selector ("Instant" / "Daily") */}
          <section className="flex flex-col gap-2">
            <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Alert Frequency
            </span>
            <div
              className="grid grid-cols-2 gap-2 p-1 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant"
              role="radiogroup"
              aria-label="Notification frequency"
            >
              <button
                type="button"
                role="radio"
                aria-checked={prefs.frequency === 'instant'}
                onClick={() => handleSelectFrequency('instant')}
                className={`min-h-[40px] px-4 py-2 rounded-sm font-label text-[14px] leading-[20px] font-semibold text-center transition-colors duration-150 ${
                  prefs.frequency === 'instant'
                    ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                Instant
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={prefs.frequency === 'daily'}
                onClick={() => handleSelectFrequency('daily')}
                className={`min-h-[40px] px-4 py-2 rounded-sm font-label text-[14px] leading-[20px] font-semibold text-center transition-colors duration-150 ${
                  prefs.frequency === 'daily'
                    ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                Daily
              </button>
            </div>
          </section>
        </div>

        {/* Primary Button: Send Test Notification */}
        <div className="pb-4">
          <button
            type="button"
            onClick={() => void handleSendTest()}
            disabled={sending}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-150 hover:bg-light-primary-container dark:hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary active:opacity-90 disabled:opacity-70"
          >
            <span>{sending ? 'Sending...' : 'Send Test Notification'}</span>
          </button>
        </div>
      </main>
    </div>
  );
}
