import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { signIn, isConfigured } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setError(null);
    setLoading(true);

    try {
      const { error } = await signIn(email, password);
      if (error) {
        // Map raw Supabase errors to friendly messages
        if (error.message.toLowerCase().includes('invalid login credentials') || error.message.toLowerCase().includes('invalid_credentials')) {
          setError('Invalid login credentials. Please check your email and password.');
        } else {
          setError(error.message);
        }
      } else {
        navigate('/my-movies');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 select-none">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
        
        {/* Left Column: Oversized Editorial Typography */}
        <div className="md:col-span-6 space-y-4 md:space-y-6">
          <span className="inline-block border border-ink bg-accent-yellow px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink shadow-brutal-sm">
            AUTHENTICATION GATE
          </span>

          <h1 className="font-serif text-4xl sm:text-7xl lg:text-8xl font-extrabold text-ink leading-[0.9] tracking-tight">
            YOUR <br />
            PERSONAL <br />
            FILM <br />
            ARCHIVE.
          </h1>

          <p className="font-mono text-xs sm:text-sm text-ink-muted uppercase tracking-wider max-w-md leading-relaxed">
            Access your saved Watchlist, Watched movies, Favorites, and Search History across devices.
          </p>
        </div>

        {/* Right Column: Brutalist Form */}
        <div className="md:col-span-6 bg-paper-card border-2 border-ink p-6 sm:p-10 shadow-brutal-xl">
          <div className="border-b-2 border-ink pb-4 mb-6">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted block mb-1">
              SECURE ACCESS
            </span>
            <h2 className="font-serif text-3xl font-extrabold text-ink">
              Sign In to MovieVault
            </h2>
          </div>

          {!isConfigured && (
            <div className="border-2 border-ink bg-accent-yellow/30 p-4 mb-6 text-xs font-mono">
              <span className="font-bold block mb-1">SUPABASE UNCONFIGURED</span>
              <p className="text-ink-muted">
                Add your Supabase URL & Key to <code className="bg-paper border border-ink px-1">.env</code> to activate live authentication. Local storage mode will save your movies seamlessly while you explore!
              </p>
            </div>
          )}

          {error && (
            <div className="border-2 border-ink bg-red-100 p-4 mb-6 text-ink flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 text-red-700 mt-0.5" />
              <div className="font-mono text-xs uppercase font-bold text-red-800 leading-relaxed">
                {error}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-mono text-xs font-bold uppercase tracking-wider text-ink mb-2">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="cinematophile@movievault.com"
                className="w-full bg-paper border-2 border-ink p-3 font-mono text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none shadow-brutal-sm"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-bold uppercase tracking-wider text-ink mb-2">
                PASSWORD
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-paper border-2 border-ink p-3 font-mono text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none shadow-brutal-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full border-2 border-ink bg-ink text-paper py-3.5 px-6 font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-brutal hover:bg-accent-yellow hover:text-ink hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all disabled:opacity-50"
            >
              <span>{loading ? 'AUTHENTICATING...' : 'SIGN IN →'}</span>
            </button>
          </form>

          <div className="border-t-2 border-ink pt-6 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-xs">
            <span className="text-ink-muted uppercase">DON'T HAVE AN ACCOUNT?</span>
            <Link
              to="/register"
              className="font-bold text-ink underline hover:text-accent-yellow uppercase"
            >
              CREATE ACCOUNT →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
