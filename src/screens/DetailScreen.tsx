import { useState } from 'react';
import { ScreenLabelBar } from '../components/ScreenLabelBar';
import type { PulseItem } from '../data/items';

interface DetailScreenProps {
  item: PulseItem;
  isSaved: boolean;
  onToggleFavorite: (item: PulseItem) => void;
  onBack: () => void;
}

export function DetailScreen({
  item,
  isSaved,
  onToggleFavorite,
  onBack,
}: DetailScreenProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex-1 flex flex-col bg-light-surface dark:bg-dark-surface min-h-0">
      <ScreenLabelBar label="4. Detail Screen" />

      {/* Top Header with Back Arrow & Title */}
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
          Item Details
        </h1>
      </header>

      {/* Main Detail Content */}
      <main className="flex-1 overflow-y-auto px-4 py-6 flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-4">
          {/* Item Visual */}
          <div className="w-full h-48 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col items-center justify-center">
            {!imgError ? (
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 text-light-on-surface-variant dark:text-dark-on-surface-variant p-4">
                <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="font-label text-[12px] font-semibold">
                  {item.title}
                </span>
              </div>
            )}
          </div>

          {/* Title & Category */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-[12px] leading-[16px] tracking-[0.3px] font-medium">
                {item.category}
              </span>
              {isSaved && (
                <span className="inline-flex items-center gap-1 font-label text-[12px] font-medium text-success dark:text-[#86EFAC]">
                  <span className="material-symbols-outlined text-[15px] material-symbols-filled" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Saved locally</span>
                </span>
              )}
            </div>

            <h2 className="font-headline text-[24px] leading-[30px] tracking-[-0.2px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
              {item.title}
            </h2>
          </div>

          {/* Full Description Text */}
          <div className="p-4 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
            <p className="font-body text-[16px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {item.description}
            </p>
          </div>
        </div>

        {/* Primary Action: Save to Favorites */}
        <div className="pb-2">
          <button
            type="button"
            onClick={() => onToggleFavorite(item)}
            className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
              isSaved
                ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-light-outline-variant dark:border-dark-outline-variant hover:opacity-90'
                : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:opacity-90'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[18px] ${
                isSaved ? 'material-symbols-filled' : ''
              }`}
              aria-hidden="true"
            >
              bookmark
            </span>
            <span>{isSaved ? 'Saved in Favorites (Remove)' : 'Save to Favorites'}</span>
          </button>
        </div>
      </main>
    </div>
  );
}
