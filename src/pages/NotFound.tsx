import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Film } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center select-none">
      <div className="border-2 border-ink bg-paper-card p-10 sm:p-16 shadow-brutal space-y-6">
        <div className="w-16 h-16 bg-accent-yellow border-2 border-ink shadow-brutal flex items-center justify-center mx-auto">
          <Film className="w-8 h-8 text-ink" />
        </div>

        <span className="font-mono text-xs uppercase tracking-widest text-ink-muted font-bold block">
          404 ERROR • ARCHIVE ENTRY MISSING
        </span>

        <h1 className="font-serif text-5xl sm:text-6xl font-extrabold text-ink tracking-tight">
          Page Not Found
        </h1>

        <p className="font-mono text-xs sm:text-sm text-ink-muted uppercase tracking-wider max-w-md mx-auto leading-relaxed">
          The requested URL path does not exist in the MovieVault catalog.
        </p>

        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 border-2 border-ink bg-ink text-paper px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest shadow-brutal hover:bg-accent-yellow hover:text-ink transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>RETURN TO ARCHIVE HOME</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
