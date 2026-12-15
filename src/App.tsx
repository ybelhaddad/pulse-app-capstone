import { useEffect, useState } from 'react';
import { PULSE_ITEMS, type PulseItem } from './data/items';
import {
  clearSession,
  loadFavorites,
  loadSession,
  loadSettings,
  removeFavorite,
  saveFavorite,
  saveSettings,
  type UserSession,
  type UserSettings,
} from './storage/localStorage';
import { LoginScreen } from './screens/LoginScreen';
import { SignupScreen } from './screens/SignupScreen';
import { HomeScreen } from './screens/HomeScreen';
import { DetailScreen } from './screens/DetailScreen';
import { FavoritesProfileScreen } from './screens/FavoritesProfileScreen';
import { ApiIntegrationScreen } from './screens/ApiIntegrationScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { SettingsMenu } from './components/SettingsMenu';
import type { MainTab } from './components/BottomTabBar';

type ScreenName =
  | 'login'
  | 'signup'
  | 'home'
  | 'detail'
  | 'favorites'
  | 'api'
  | 'settings'
  | 'notifications';

export default function App() {
  const [session, setSession] = useState<UserSession | null>(() => loadSession());
  const [screen, setScreen] = useState<ScreenName>(() =>
    loadSession() ? 'home' : 'login'
  );
  const [returnScreen, setReturnScreen] = useState<ScreenName>('home');
  const [selectedItem, setSelectedItem] = useState<PulseItem>(PULSE_ITEMS[0]);
  const [favorites, setFavorites] = useState<PulseItem[]>(() => loadFavorites());
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.darkMode]);

  const handleLoginSuccess = (user: UserSession) => {
    setSession(user);
    setFavorites(loadFavorites());
    setScreen('home');
  };

  const handleSignupSuccess = (user: UserSession) => {
    setSession(user);
    setFavorites(loadFavorites());
    setScreen('home');
  };

  const handleLogout = () => {
    clearSession();
    setMenuOpen(false);
    setSession(null);
    setScreen('login');
  };

  const handleSelectItem = (item: PulseItem, origin: ScreenName) => {
    setSelectedItem(item);
    setReturnScreen(origin);
    setScreen('detail');
  };

  const handleToggleFavorite = (item: PulseItem) => {
    const exists = favorites.some((fav) => fav.id === item.id);
    const updated = exists ? removeFavorite(item.id) : saveFavorite(item);
    setFavorites(updated);
  };

  const handleRemoveFavorite = (itemId: string) => {
    const updated = removeFavorite(itemId);
    setFavorites(updated);
  };

  const handleSaveSettings = (next: UserSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  const handleSelectTab = (tab: MainTab) => {
    setMenuOpen(false);
    setScreen(tab);
  };

  const activeUser: UserSession = session ?? {
    username: 'Alex Rivera',
    email: 'alex.rivera@pulseapp.io',
  };

  return (
    <div className="min-h-screen w-full bg-[#EDEDF9] dark:bg-[#090B11] flex items-center justify-center sm:p-6">
      {/* Centered 390px Mobile Phone Frame */}
      <div className="w-full sm:w-[390px] min-h-screen sm:min-h-0 sm:h-[820px] sm:max-h-[92vh] bg-light-surface dark:bg-dark-surface sm:rounded-[32px] sm:border-[6px] sm:border-[#2E3039] dark:sm:border-[#33343D] sm:shadow-2xl relative overflow-hidden flex flex-col">
        {screen === 'login' && (
          <LoginScreen
            onLoginSuccess={handleLoginSuccess}
            onNavigateToSignup={() => setScreen('signup')}
          />
        )}

        {screen === 'signup' && (
          <SignupScreen
            onSignupSuccess={handleSignupSuccess}
            onNavigateToLogin={() => setScreen('login')}
          />
        )}

        {screen === 'home' && (
          <HomeScreen
            onSelectItem={(item) => handleSelectItem(item, 'home')}
            onOpenSettingsMenu={() => setMenuOpen(true)}
            onSelectTab={handleSelectTab}
            favoritesCount={favorites.length}
          />
        )}

        {screen === 'detail' && (
          <DetailScreen
            item={selectedItem}
            isSaved={favorites.some((fav) => fav.id === selectedItem.id)}
            onToggleFavorite={handleToggleFavorite}
            onBack={() => setScreen(returnScreen)}
          />
        )}

        {screen === 'favorites' && (
          <FavoritesProfileScreen
            user={activeUser}
            favorites={favorites}
            onSelectItem={(item) => handleSelectItem(item, 'favorites')}
            onRemoveFavorite={handleRemoveFavorite}
            onBack={() => setScreen('home')}
            onSelectTab={handleSelectTab}
            onExploreHome={() => setScreen('home')}
          />
        )}

        {screen === 'api' && (
          <ApiIntegrationScreen
            autoRefresh={settings.autoRefresh}
            favoritesCount={favorites.length}
            onBack={() => setScreen('home')}
            onSelectTab={handleSelectTab}
          />
        )}

        {screen === 'settings' && (
          <SettingsScreen
            settings={settings}
            onSaveSettings={handleSaveSettings}
            onBack={() => setScreen('home')}
          />
        )}

        {screen === 'notifications' && (
          <NotificationsScreen onBack={() => setScreen('home')} />
        )}

        {/* Slide-Out Settings Menu Overlay */}
        <SettingsMenu
          isOpen={menuOpen}
          user={activeUser}
          onClose={() => setMenuOpen(false)}
          onNavigateProfile={() => {
            setMenuOpen(false);
            setScreen('favorites');
          }}
          onNavigateSettings={() => {
            setMenuOpen(false);
            setScreen('settings');
          }}
          onNavigateNotifications={() => {
            setMenuOpen(false);
            setScreen('notifications');
          }}
          onLogout={handleLogout}
        />
      </div>
    </div>
  );
}
