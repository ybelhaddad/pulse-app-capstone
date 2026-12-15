import { useState } from 'react';
import { ScreenLabelBar } from '../components/ScreenLabelBar';
import type { UserSettings } from '../storage/localStorage';

interface SettingsScreenProps {
  settings: UserSettings;
  onSaveSettings: (next: UserSettings) => void;
  onBack: () => void;
}

export function SettingsScreen({
  settings,
  onSaveSettings,
  onBack,
}: SettingsScreenProps) {
  const [draft, setDraft] = useState<UserSettings>(settings);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const toggleField = (key: keyof UserSettings) => {
    setSavedFeedback(false);
    setDraft((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    onSaveSettings(draft);
    setSavedFeedback(true);
  };

  const rows: { key: keyof UserSettings; label: string }[] = [
    { key: 'darkMode', label: 'Dark Mode' },
    { key: 'localSync', label: 'Local Sync' },
    { key: 'autoRefresh', label: 'Auto Refresh' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-light-surface dark:bg-dark-surface min-h-0">
      <ScreenLabelBar label="8. Settings Screen" />

      {/* Header */}
      <header className="w-full px-4 py-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-4 shrink-0">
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
          Settings
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-6 flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-4">
          {savedFeedback && (
            <div
              role="status"
              className="px-4 py-2.5 rounded-md bg-success-container text-on-success-container border border-success flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                check_circle
              </span>
              <span className="font-label text-[12px] leading-[16px] font-semibold">
                Preferences saved to local storage.
              </span>
            </div>
          )}

          <section className="flex flex-col gap-2" aria-label="App preferences">
            <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Preferences
            </span>

            {rows.map((row) => {
              const checked = draft[row.key];
              return (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-4 p-4 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
                >
                  <span className="font-title text-[14px] leading-[18px] tracking-[0.1px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {row.label}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={checked}
                    aria-label={row.label}
                    onClick={() => toggleField(row.key)}
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      checked
                        ? 'bg-light-primary dark:bg-dark-primary'
                        : 'bg-light-surface-container-highest dark:bg-dark-surface-container-highest border border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 rounded-full transition-transform duration-150 ${
                        checked
                          ? 'translate-x-6 bg-light-on-primary dark:bg-dark-on-primary'
                          : 'translate-x-1 bg-light-on-surface-variant dark:bg-dark-on-surface-variant'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </section>
        </div>

        {/* Save Settings Button */}
        <div className="pb-2">
          <button
            type="button"
            onClick={handleSave}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-150 hover:bg-light-primary-container dark:hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary active:opacity-90"
          >
            <span>Save Settings</span>
          </button>
        </div>
      </main>
    </div>
  );
}
