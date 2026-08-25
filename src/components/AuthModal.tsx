import React from 'react';
import { Link } from 'react-router-dom';
import { X, Lock, ArrowRight } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

export const AuthModal: React.FC = () => {
  const { authModalOpen, setAuthModalOpen } = useLibrary();

  if (!authModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm select-none animate-fadeIn">
      <div className="bg-paper border-2 border-ink shadow-brutal-xl max-w-md w-full p-6 sm:p-8 relative">
        <button
          onClick={() => setAuthModalOpen(false)}
          className="absolute top-4 right-4 p-1.5 border-2 border-ink bg-paper-card hover:bg-ink hover:text-paper transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 bg-accent-yellow border-2 border-ink shadow-brutal flex items-center justify-center mb-6">
          <Lock className="w-6 h-6 text-ink" />
        </div>

        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted font-bold block mb-1">
          AUTHENTICATION REQUIRED
        </span>

        <h3 className="font-serif text-3xl font-extrabold text-ink mb-2 leading-tight">
          Sign in to save movies.
        </h3>

        <p className="font-mono text-xs text-ink-muted uppercase tracking-wider mb-6 leading-relaxed">
          Create an account or log in to curate your personal Watchlist, Watched movies, and Favorites.
        </p>

        <div className="space-y-3">
          <Link
            to="/login"
            onClick={() => setAuthModalOpen(false)}
            className="w-full flex items-center justify-center gap-2 border-2 border-ink bg-ink text-paper py-3.5 px-4 font-mono text-xs font-bold uppercase tracking-widest shadow-brutal hover:bg-accent-yellow hover:text-ink transition-all"
          >
            <span>SIGN IN</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/register"
            onClick={() => setAuthModalOpen(false)}
            className="w-full flex items-center justify-center gap-2 border-2 border-ink bg-paper py-3 px-4 font-mono text-xs font-bold uppercase tracking-widest shadow-brutal hover:bg-paper-dark transition-all"
          >
            <span>CREATE ACCOUNT</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
