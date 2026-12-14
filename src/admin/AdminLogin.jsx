import { useState } from 'react';
import { Eye, EyeOff, Lock, Plane } from 'lucide-react';
import ThemeToggle from '../theme/ThemeToggle';
import Button from '../components/ui/Button';
import { Input } from '../components/ui/Field';

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'royaladmin2024';

export default function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    window.setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem('ra_admin_auth', 'true');
        onLogin();
      } else {
        setError('Incorrect password. Please try again.');
      }
      setLoading(false);
    }, 400);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-canvas px-4 py-16">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="absolute justify-self-end right-4 top-4 z-10">
        <ThemeToggle />
      </div>

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-on-accent shadow-lg">
            <Plane className="h-8 w-8" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-semibold text-ink">Royal Airplanes</h1>
          <p className="mt-1 text-sm text-muted">Admin control panel</p>
        </div>

        <div className="rounded-panel border border-line bg-surface p-7 shadow-xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent-text">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-semibold text-ink">Secure login</h2>
              <p className="text-sm text-muted">Enter the admin password to continue</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <Input
                label="Admin password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
                className="pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-4 top-10 text-muted transition-colors hover:text-ink"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {error && (
              <div role="alert" className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
                {error}
              </div>
            )}

            <Button type="submit" loading={loading} className="w-full">
              {loading ? 'Verifying…' : 'Login to admin panel'}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-muted">Royal Airplanes · Admin portal</p>
      </div>
    </div>
  );
}
