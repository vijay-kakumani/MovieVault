import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, LogOut, Film, Bookmark, Heart, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';
import { LogoIcon } from '../components/LogoIcon';

export const Profile: React.FC = () => {
  const { user, signOut } = useAuth();
  const { libraryMovies } = useLibrary();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const counts = {
    total: libraryMovies.length,
    watchlist: libraryMovies.filter(m => m.status === 'watchlist').length,
    watched: libraryMovies.filter(m => m.status === 'watched').length,
    favorites: libraryMovies.filter(m => m.is_favorite).length,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 pb-2 select-none">
      {/* Header */}
      <div className="border-b-2 border-ink pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted font-bold block mb-1">
            MEMBER ARCHIVE • USER PROFILE
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
            Account Dossier
          </h1>
        </div>

        <button
          onClick={handleSignOut}
          className="border-2 border-ink bg-paper px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-brutal hover:bg-ink hover:text-paper transition-all flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>SIGN OUT</span>
        </button>
      </div>

      {/* Account Info Box */}
      <div className="bg-paper-card border-2 border-ink p-4 sm:p-6 shadow-brutal">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-accent-yellow border-2 border-ink shadow-brutal flex items-center justify-center font-serif text-xl sm:text-2xl font-bold text-ink">
            {user?.email?.[0].toUpperCase() || 'U'}
          </div>
          <div className="min-w-0 flex-1">
            <span className="font-mono text-[10px] sm:text-xs text-ink-muted uppercase font-bold block mb-0.5">
              LOGGED IN AS
            </span>
            <h2 className="font-serif text-lg sm:text-2xl font-bold text-ink truncate break-all">
              {user?.email || 'Guest User'}
            </h2>
          </div>
        </div>
      </div>

      {/* Statistics Overview Grid */}
      <div className="space-y-4">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted block border-b border-ink/20 pb-1">
          ARCHIVE STATISTICS
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-paper-card border-2 border-ink p-4 shadow-brutal text-center space-y-1">
            <Film className="w-5 h-5 mx-auto text-ink" />
            <span className="font-serif text-2xl sm:text-3xl font-extrabold text-ink block">{counts.total}</span>
            <span className="font-mono text-[10px] text-ink-muted uppercase font-bold block">TOTAL SAVED</span>
          </div>

          <div className="bg-paper-card border-2 border-ink p-4 shadow-brutal text-center space-y-1">
            <Bookmark className="w-5 h-5 mx-auto text-ink" />
            <span className="font-serif text-2xl sm:text-3xl font-extrabold text-ink block">{counts.watchlist}</span>
            <span className="font-mono text-[10px] text-ink-muted uppercase font-bold block">WATCHLIST</span>
          </div>

          <div className="bg-paper-card border-2 border-ink p-4 shadow-brutal text-center space-y-1">
            <CheckCircle className="w-5 h-5 mx-auto text-ink" />
            <span className="font-serif text-2xl sm:text-3xl font-extrabold text-ink block">{counts.watched}</span>
            <span className="font-mono text-[10px] text-ink-muted uppercase font-bold block">WATCHED</span>
          </div>

          <div className="bg-paper-card border-2 border-ink p-4 shadow-brutal text-center space-y-1">
            <Heart className="w-5 h-5 mx-auto text-ink fill-accent-yellow" />
            <span className="font-serif text-2xl sm:text-3xl font-extrabold text-ink block">{counts.favorites}</span>
            <span className="font-mono text-[10px] text-ink-muted uppercase font-bold block">FAVORITES</span>
          </div>
        </div>
      </div>

      {/* Quick Navigation Action Links */}
      <div className="border-t-2 border-ink pt-6 flex flex-wrap gap-4">
        <Link
          to="/my-movies"
          className="border-2 border-ink bg-ink text-paper px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider shadow-brutal hover:bg-accent-yellow hover:text-ink transition-all"
        >
          GO TO MY MOVIES ARCHIVE →
        </Link>
      </div>

      {/* Account Section Clean Editorial Footer */}
      <footer className="border-t-2 border-ink pt-6 mt-8 select-none font-mono text-xs text-ink-muted">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <LogoIcon size="sm" />
            <span className="font-serif font-bold text-ink text-base tracking-tight">MOVIEVAULT</span>
            <span className="text-xs text-ink-muted">— PERSONAL FILM DISCOVERY & ARCHIVE</span>
          </div>

          <div className="text-[11px] font-bold uppercase text-ink-muted">
            VOL. 2026
          </div>
        </div>
      </footer>
    </div>
  );
};
