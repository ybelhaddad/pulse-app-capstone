import { useCallback, useEffect, useState } from 'react';
import { ScreenLabelBar } from '../components/ScreenLabelBar';
import { BottomTabBar, type MainTab } from '../components/BottomTabBar';
import { fetchExternalFeed, type ExternalApiPost } from '../services/apiService';

interface ApiIntegrationScreenProps {
  autoRefresh: boolean;
  favoritesCount: number;
  onBack: () => void;
  onSelectTab: (tab: MainTab) => void;
}

export function ApiIntegrationScreen({
  autoRefresh,
  favoritesCount,
  onBack,
  onSelectTab,
}: ApiIntegrationScreenProps) {
  const [posts, setPosts] = useState<ExternalApiPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedLabel, setLastSyncedLabel] = useState('Connecting...');

  const loadFeed = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchExternalFeed();
      setPosts(result.posts);
      const timeStr = result.fetchedAt.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setLastSyncedLabel(`Synced ${timeStr}`);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach external REST endpoint.';
      setError(message);
      setLastSyncedLabel('Sync failed');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFeed();
  }, [loadFeed]);

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = window.setInterval(() => {
      void loadFeed();
    }, 30000);
    return () => window.clearInterval(interval);
  }, [autoRefresh, loadFeed]);

  return (
    <div className="flex-1 flex flex-col bg-light-surface dark:bg-dark-surface min-h-0">
      <ScreenLabelBar label="6. External API Integration Screen" />

      {/* Header with Refresh Icon */}
      <header className="w-full px-4 py-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-150 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <h1 className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
            External API Data
          </h1>
        </div>

        <button
          type="button"
          onClick={() => void loadFeed()}
          disabled={loading}
          aria-label="Refresh API data"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-150 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-60 shrink-0"
        >
          <span
            className={`material-symbols-outlined text-[20px] ${
              loading ? 'animate-spin' : ''
            }`}
            aria-hidden="true"
          >
            refresh
          </span>
        </button>
      </header>

      {/* Live API Data Cards */}
      <main className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Live Endpoints
          </span>
          <span className="font-mono text-[12px] leading-[16px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {lastSyncedLabel}
          </span>
        </div>

        {error && (
          <div
            role="alert"
            className="p-4 rounded-md bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container border border-light-error dark:border-dark-error flex flex-col gap-3"
          >
            <div className="flex items-start gap-2 text-[13px] font-medium">
              <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                cloud_off
              </span>
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => void loadFeed()}
              className="self-start px-3 py-1.5 rounded-sm bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-label text-[12px] font-semibold"
            >
              Retry Request
            </button>
          </div>
        )}

        {loading && posts.length === 0 ? (
          <div className="grid grid-cols-1 gap-2" aria-label="Loading API feed">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="p-4 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant animate-pulse flex flex-col gap-2"
              >
                <div className="h-4 w-2/3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                <div className="h-3 w-full rounded bg-light-surface-container dark:bg-dark-surface-container" />
                <div className="h-3 w-4/5 rounded bg-light-surface-container dark:bg-dark-surface-container" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2">
            {posts.map((post) => {
              const isDelayed = post.status === 'Delayed';
              return (
                <article
                  key={post.id}
                  className="flex flex-col gap-2 p-4 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
                >
                  <header className="flex items-start justify-between gap-2">
                    <h2 className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {post.title}
                    </h2>
                    <span
                      role="status"
                      className={`inline-flex items-center px-2 py-0.5 rounded-full font-label text-[12px] leading-[16px] tracking-[0.3px] font-medium shrink-0 ${
                        isDelayed
                          ? 'bg-warning-container text-on-warning-container'
                          : 'bg-success-container text-on-success-container'
                      }`}
                    >
                      {post.status}
                    </span>
                  </header>
                  <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {post.body}
                  </p>
                  <div className="flex items-center gap-2 pt-1 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    <span>GET /posts/{post.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.latencyMs}ms</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <BottomTabBar
        activeTab="api"
        favoritesCount={favoritesCount}
        onSelectTab={onSelectTab}
      />
    </div>
  );
}
