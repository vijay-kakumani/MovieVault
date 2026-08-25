import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);

  const { signUp, isConfigured } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please verify your password entry.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters in length.');
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const { error } = await signUp(email, password);
      if (error) {
        setError(error.message);
      } else {
        setSuccess(true);
        setTimeout(() => {
          navigate('/my-movies');
        }, 1500);
      }
    } catch (err: any) {
      setError(err.message || 'Account registration failed.');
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
            CREATE ACCOUNT
          </span>

          <h1 className="font-serif text-4xl sm:text-7xl lg:text-8xl font-extrabold text-ink leading-[0.9] tracking-tight">
            START <br />
            BUILDING <br />
            YOUR <br />
            COLLECTION.
          </h1>

          <p className="font-mono text-xs sm:text-sm text-ink-muted uppercase tracking-wider max-w-md leading-relaxed">
            Never lose another movie title. Create your personal film vault today.
          </p>
        </div>

        {/* Right Column: Brutalist Form */}
        <div className="md:col-span-6 bg-paper-card border-2 border-ink p-6 sm:p-10 shadow-brutal-xl">
          <div className="border-b-2 border-ink pb-4 mb-6">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted block mb-1">
              REGISTRATION
            </span>
            <h2 className="font-serif text-3xl font-extrabold text-ink">
              Create MovieVault Account
            </h2>
          </div>

          {success && (
            <div className="border-2 border-ink bg-green-100 p-4 mb-6 text-ink flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-700 shrink-0" />
              <div className="font-mono text-xs uppercase font-bold text-green-800">
                Account created successfully! Redirecting to archive...
              </div>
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

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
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
                placeholder="At least 6 characters"
                className="w-full bg-paper border-2 border-ink p-3 font-mono text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none shadow-brutal-sm"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-bold uppercase tracking-wider text-ink mb-2">
                CONFIRM PASSWORD
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat password"
                className="w-full bg-paper border-2 border-ink p-3 font-mono text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none shadow-brutal-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full border-2 border-ink bg-ink text-paper py-3.5 px-6 font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-brutal hover:bg-accent-yellow hover:text-ink hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all disabled:opacity-50"
            >
              <span>{loading ? 'REGISTERING...' : 'CREATE ACCOUNT →'}</span>
            </button>
          </form>

          <div className="border-t-2 border-ink pt-6 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-xs">
            <span className="text-ink-muted uppercase">ALREADY HAVE AN ACCOUNT?</span>
            <Link
              to="/login"
              className="font-bold text-ink underline hover:text-accent-yellow uppercase"
            >
              SIGN IN HERE →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
