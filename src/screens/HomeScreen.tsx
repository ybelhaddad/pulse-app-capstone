import { ScreenLabelBar } from '../components/ScreenLabelBar';
import { BottomTabBar, type MainTab } from '../components/BottomTabBar';
import { PULSE_ITEMS, type PulseItem } from '../data/items';

interface HomeScreenProps {
  onSelectItem: (item: PulseItem) => void;
  onOpenSettingsMenu: () => void;
  onSelectTab: (tab: MainTab) => void;
  favoritesCount: number;
}

export function HomeScreen({
  onSelectItem,
  onOpenSettingsMenu,
  onSelectTab,
  favoritesCount,
}: HomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col bg-light-surface dark:bg-dark-surface min-h-0">
      <ScreenLabelBar label="3. Home Screen" />

      {/* Top Header Bar */}
      <header className="w-full px-4 py-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <span className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            PulseApp
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenSettingsMenu}
          aria-label="Open settings menu"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-150 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            menu
          </span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-[17px] leading-[22px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Explore Items
          </h1>
          <span className="font-label text-[12px] leading-[16px] tracking-[0.3px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {PULSE_ITEMS.length} items
          </span>
        </div>

        {/* List of 4 Item Cards */}
        <div className="grid grid-cols-1 gap-2">
          {PULSE_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item)}
              className="w-full text-left flex items-center justify-between gap-4 p-4 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-150 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <div className="flex flex-col gap-1 min-w-0">
                <h2 className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                  {item.title}
                </h2>
                <p className="font-body text-[13px] leading-[18px] tracking-[0.1px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {item.subtitle}
                </p>
              </div>
              <span
                className="material-symbols-outlined text-light-on-surface-variant dark:text-dark-on-surface-variant text-[20px] shrink-0"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>
          ))}
        </div>
      </main>

      <BottomTabBar
        activeTab="home"
        favoritesCount={favoritesCount}
        onSelectTab={onSelectTab}
      />
    </div>
  );
}
