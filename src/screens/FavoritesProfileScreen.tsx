import { ScreenLabelBar } from '../components/ScreenLabelBar';
import { BottomTabBar, type MainTab } from '../components/BottomTabBar';
import type { PulseItem } from '../data/items';
import type { UserSession } from '../storage/localStorage';

interface FavoritesProfileScreenProps {
  user: UserSession;
  favorites: PulseItem[];
  onSelectItem: (item: PulseItem) => void;
  onRemoveFavorite: (itemId: string) => void;
  onBack: () => void;
  onSelectTab: (tab: MainTab) => void;
  onExploreHome: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/[\s._-]+/).filter(Boolean);
  if (parts.length === 0) return 'PA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function FavoritesProfileScreen({
  user,
  favorites,
  onSelectItem,
  onRemoveFavorite,
  onBack,
  onSelectTab,
  onExploreHome,
}: FavoritesProfileScreenProps) {
  const initials = getInitials(user.username);

  return (
    <div className="flex-1 flex flex-col bg-light-surface dark:bg-dark-surface min-h-0">
      <ScreenLabelBar label="5. Favorites / Profile Screen" />

      {/* Top Header */}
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
          Profile &amp; Favorites
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-6">
        {/* User Profile Card */}
        <section aria-label="User profile">
          <article className="flex items-center gap-4 p-4 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="w-12 h-12 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
              <span className="font-headline text-[15px] leading-[20px] font-semibold">
                {initials}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <h2 className="font-headline text-[17px] leading-[22px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                {user.username}
              </h2>
              <p className="font-body text-[13px] leading-[18px] tracking-[0.1px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {user.email}
              </p>
            </div>
          </article>
        </section>

        {/* Saved Favorites (Local Storage) */}
        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Saved Favorites (Local Storage)
            </h2>
            <span className="font-label text-[12px] leading-[16px] tracking-[0.3px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {favorites.length} saved
            </span>
          </div>

          {favorites.length === 0 ? (
            <div className="p-6 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center text-center gap-3">
              <span
                className="material-symbols-outlined text-[32px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                aria-hidden="true"
              >
                bookmark_border
              </span>
              <div className="flex flex-col gap-1">
                <p className="font-title text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  No favorites saved yet
                </p>
                <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Open any item on the Home screen and tap Save to Favorites.
                </p>
              </div>
              <button
                type="button"
                onClick={onExploreHome}
                className="mt-1 px-4 py-2 min-h-[40px] rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-semibold transition-colors hover:bg-light-primary-container dark:hover:opacity-90"
              >
                Explore Items
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              {favorites.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-150 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high"
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="flex-1 min-w-0 flex items-center gap-3 p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary rounded-l-md"
                  >
                    <span
                      className="material-symbols-outlined material-symbols-filled text-light-primary dark:text-dark-primary text-[20px] shrink-0"
                      aria-hidden="true"
                    >
                      bookmark
                    </span>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <h3 className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                        {item.title}
                      </h3>
                      <p className="font-body text-[13px] leading-[18px] tracking-[0.1px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                        {item.category} · Saved locally
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center pr-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onRemoveFavorite(item.id)}
                      aria-label={`Remove ${item.title} from favorites`}
                      title="Remove from favorites"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error hover:bg-light-error-container/50 dark:hover:bg-dark-error-container/50 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        close
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      aria-label={`View ${item.title}`}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        chevron_right
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <BottomTabBar
        activeTab="favorites"
        favoritesCount={favorites.length}
        onSelectTab={onSelectTab}
      />
    </div>
  );
}
