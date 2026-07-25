import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import HeroSlideshow from '../components/HeroSlideshow.jsx';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.login({ email, password });
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex bg-surface">
      {/* Left half: showcase slideshow */}
      <div className="hidden md:flex md:w-1/2 items-center justify-center bg-surface-container-low p-lg">
        <HeroSlideshow className="w-full max-w-xl" />
      </div>

      {/* Right half: login */}
      <div className="relative flex-1 flex items-center justify-center p-margin overflow-hidden">
        <div className="absolute w-96 h-96 bg-primary/15 blur-[100px] rounded-full top-[-10%] right-[-10%]" />
        <div className="absolute w-80 h-80 bg-tertiary-container/15 blur-[100px] rounded-full bottom-[-5%] left-[-5%]" />

      <main className="relative z-10 w-full max-w-md">
        <div className="text-center mb-lg">
          <span className="material-symbols-outlined text-[48px] text-primary">leaderboard</span>
          <h1 className="text-display-lg text-primary tracking-tight mt-2">LeadDesk Mini</h1>
          <p className="text-label-lg text-secondary tracking-[0.2em] uppercase mt-1">Admin Access</p>
        </div>

        <section className="bg-surface-container-lowest border border-outline-variant/30 rounded-[24px] p-lg shadow-[0_0_40px_rgba(112,89,0,0.08)]">
          <form className="space-y-md" onSubmit={handleSubmit}>
            <div className="space-y-xs">
              <label className="block text-label-md text-on-surface-variant ml-1" htmlFor="admin_id">
                Admin Email
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
                  alternate_email
                </span>
                <input
                  id="admin_id"
                  name="admin_id"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@leaddesk.dev"
                  className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low border border-outline-variant rounded-xl text-on-surface placeholder:text-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            <div className="space-y-xs">
              <label className="block text-label-md text-on-surface-variant ml-1" htmlFor="security_key">
                Password
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
                  lock_person
                </span>
                <input
                  id="security_key"
                  name="security_key"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-12 pr-12 py-3.5 bg-surface-container-low border border-outline-variant rounded-xl text-on-surface placeholder:text-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            {error && <p className="text-error text-label-md">{error}</p>}

            <div className="pt-sm">
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary text-label-lg py-4 rounded-xl shadow-md hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-sm disabled:opacity-60"
              >
                <span>{submitting ? 'Authorizing…' : 'Sign In'}</span>
                {!submitting && <span className="material-symbols-outlined text-[20px]">shield_lock</span>}
              </button>
            </div>
          </form>

          <div className="mt-lg pt-md border-t border-outline-variant/30 flex justify-between items-center">
            <div className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-[16px] text-tertiary">verified_user</span>
              <span className="text-label-md text-on-surface-variant">Session-based Auth</span>
            </div>
            <div className="flex items-center gap-xs">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-label-md text-on-surface-variant">Systems Active</span>
            </div>
          </div>
        </section>

        <footer className="mt-lg text-center">
          <p className="text-body-md text-outline">Unauthorized access is strictly prohibited and monitored.</p>
        </footer>
      </main>
      </div>
    </div>
  );
}
