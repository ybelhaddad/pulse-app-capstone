export type MainTab = 'home' | 'api' | 'favorites';

interface BottomTabBarProps {
  activeTab: MainTab;
  favoritesCount: number;
  onSelectTab: (tab: MainTab) => void;
}

export function BottomTabBar({
  activeTab,
  favoritesCount,
  onSelectTab,
}: BottomTabBarProps) {
  const tabs: { id: MainTab; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'api', label: 'API Feed', icon: 'api' },
    { id: 'favorites', label: 'Favorites', icon: 'bookmarks' },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="w-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-t border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-3 shrink-0"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`min-h-[56px] flex flex-col items-center justify-center gap-0.5 py-2 px-2 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
              isActive
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            <div className="relative flex items-center justify-center">
              <span
                className={`material-symbols-outlined text-[22px] ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              {tab.id === 'favorites' && favoritesCount > 0 && (
                <span className="ml-1 text-[11px] font-semibold tabular-nums">
                  ({favoritesCount})
                </span>
              )}
            </div>
            <span className="font-label text-[11px] leading-[14px] font-semibold whitespace-nowrap">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
