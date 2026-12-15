import { useState, type FormEvent } from 'react';
import { ScreenLabelBar } from '../components/ScreenLabelBar';
import { registerUser, type UserSession } from '../storage/localStorage';

interface SignupScreenProps {
  onSignupSuccess: (user: UserSession) => void;
  onNavigateToLogin: () => void;
}

export function SignupScreen({
  onSignupSuccess,
  onNavigateToLogin,
}: SignupScreenProps) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const result = registerUser(username, email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    onSignupSuccess(result.user);
  };

  return (
    <div className="flex-1 flex flex-col bg-light-surface dark:bg-dark-surface overflow-y-auto">
      <ScreenLabelBar label="2. Registration Screen" />

      <main className="flex-1 flex flex-col justify-between px-4 py-8 gap-8">
        <div className="flex flex-col gap-6">
          {/* Header */}
          <header className="flex flex-col gap-1 pt-2">
            <div className="w-11 h-11 rounded-md bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                person_add
              </span>
            </div>
            <h1 className="font-headline text-[24px] leading-[30px] tracking-[-0.2px] font-bold text-light-on-surface dark:text-dark-on-surface">
              Registration
            </h1>
            <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Create a new PulseApp account to sync favorites and alerts.
            </p>
          </header>

          {/* Registration Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-6 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant"
          >
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 px-3 py-2.5 rounded-md bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container border border-light-error dark:border-dark-error text-[13px] leading-[18px] font-medium"
              >
                <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5" aria-hidden="true">
                  error
                </span>
                <span>{error}</span>
              </div>
            )}

            {/* Username Input */}
            <label className="flex flex-col gap-1 w-full">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Username
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="alex.rivera"
                autoComplete="name"
                className="w-full min-h-[44px] px-4 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-[14px] leading-[20px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
              />
            </label>

            {/* Email Input */}
            <label className="flex flex-col gap-1 w-full">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Email
              </span>
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-light-on-surface-variant dark:text-dark-on-surface-variant text-[17px] absolute left-4 pointer-events-none"
                >
                  mail
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="alex.rivera@pulseapp.io"
                  inputMode="email"
                  autoComplete="email"
                  className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-[14px] leading-[20px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
                />
              </div>
            </label>

            {/* Password Input */}
            <label className="flex flex-col gap-1 w-full">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Password
              </span>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  className="w-full min-h-[44px] pl-4 pr-11 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-[14px] leading-[20px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 w-9 h-9 flex items-center justify-center rounded-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
              <span className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Minimum 6 characters
              </span>
            </label>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-150 hover:bg-light-primary-container dark:hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary active:opacity-90"
            >
              <span>Sign Up</span>
            </button>
          </form>
        </div>

        {/* Bottom Link */}
        <footer className="pb-4 text-center">
          <button
            type="button"
            onClick={onNavigateToLogin}
            className="inline-flex items-center justify-center min-h-[44px] font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm px-3 py-2"
          >
            <span>
              Already have an account?{' '}
              <span className="font-label font-semibold text-light-primary dark:text-dark-primary">
                Login
              </span>
            </span>
          </button>
        </footer>
      </main>
    </div>
  );
}
