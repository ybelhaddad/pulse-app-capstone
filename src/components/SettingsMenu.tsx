import { ScreenLabelBar } from './ScreenLabelBar';
import type { UserSession } from '../storage/localStorage';

interface SettingsMenuProps {
  isOpen: boolean;
  user: UserSession;
  onClose: () => void;
  onNavigateProfile: () => void;
  onNavigateSettings: () => void;
  onNavigateNotifications: () => void;
  onLogout: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/[\s._-]+/).filter(Boolean);
  if (parts.length === 0) return 'PA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function SettingsMenu({
  isOpen,
  user,
  onClose,
  onNavigateProfile,
  onNavigateSettings,
  onNavigateNotifications,
  onLogout,
}: SettingsMenuProps) {
  if (!isOpen) return null;

  const initials = getInitials(user.username);

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Settings navigation menu"
    >
      <ScreenLabelBar label="7. Settings Menu Screen" />

      <div className="flex-1 relative flex">
        {/* Scrim */}
        <button
          type="button"
          aria-label="Close settings menu"
          onClick={onClose}
          className="absolute inset-0 bg-light-inverse-surface/40 dark:bg-black/60 z-10 cursor-default"
        />

        {/* Open Slide-Out Navigation Menu */}
        <aside className="relative w-72 h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant z-20 flex flex-col justify-between p-4">
          <div className="flex flex-col gap-6">
            {/* Drawer Header */}
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-10 h-10 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
                  <span className="font-headline text-[14px] leading-[18px] font-semibold">
                    {initials}
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-[14px] leading-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                    {user.username}
                  </span>
                  <span className="font-body text-[12px] leading-[16px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    {user.email}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-150 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {/* Menu Items */}
            <nav className="flex flex-col gap-1" aria-label="Menu options">
              <button
                type="button"
                onClick={onNavigateProfile}
                className="w-full min-h-[44px] flex items-center gap-4 px-4 py-2 rounded-md bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-[14px] leading-[20px] font-semibold text-left transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  person
                </span>
                <span>Profile</span>
              </button>

              <button
                type="button"
                onClick={onNavigateSettings}
                className="w-full min-h-[44px] flex items-center gap-4 px-4 py-2 rounded-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high font-label text-[14px] leading-[20px] font-semibold text-left transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span
                  className="material-symbols-outlined text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  aria-hidden="true"
                >
                  settings
                </span>
                <span>Settings</span>
              </button>

              <button
                type="button"
                onClick={onNavigateNotifications}
                className="w-full min-h-[44px] flex items-center gap-4 px-4 py-2 rounded-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high font-label text-[14px] leading-[20px] font-semibold text-left transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span
                  className="material-symbols-outlined text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  aria-hidden="true"
                >
                  notifications
                </span>
                <span>Notifications</span>
              </button>
            </nav>
          </div>

          {/* Logout at Bottom */}
          <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={onLogout}
              className="w-full min-h-[44px] flex items-center gap-4 px-4 py-2 rounded-md text-light-error dark:text-dark-error hover:bg-light-error-container dark:hover:bg-dark-error-container font-label text-[14px] leading-[20px] font-semibold text-left transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-error"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                logout
              </span>
              <span>Logout</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
