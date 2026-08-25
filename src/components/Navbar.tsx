import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Home as HomeIcon, Film, Bookmark, Clock, User, Heart, Compass } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { LogoIcon } from './LogoIcon';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-paper border-b-2 border-ink text-ink select-none">
      {/* Main Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-3 sm:py-4 flex items-center justify-between gap-4">
          
          {/* Logo & Brand Identity */}
          <Link to="/" className="group flex items-center gap-2.5 sm:gap-3 shrink-0">
            <LogoIcon size="md" className="transition-transform group-hover:translate-x-[-2px] group-hover:translate-y-[-2px]" />
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight leading-none text-ink">
                MOVIEVAULT
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-ink-muted mt-0.5">
                FILM DISCOVERY & ARCHIVE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (with whitespace-nowrap) */}
          <nav className="hidden md:flex items-center gap-3 lg:gap-5 font-mono text-xs uppercase tracking-wider font-semibold">
            <Link
              to="/"
              className={`flex items-center gap-1.5 py-1 px-2 border-2 transition-all whitespace-nowrap ${
                isActive('/')
                  ? 'border-ink bg-ink text-paper shadow-brutal-sm'
                  : 'border-transparent hover:border-ink hover:bg-paper-card'
              }`}
            >
              <HomeIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Home</span>
            </Link>

            <Link
              to="/discover"
              className={`flex items-center gap-1.5 py-1 px-2 border-2 transition-all whitespace-nowrap ${
                isActive('/discover')
                  ? 'border-ink bg-ink text-paper shadow-brutal-sm'
                  : 'border-transparent hover:border-ink hover:bg-paper-card'
              }`}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>Discover</span>
            </Link>

            <Link
              to="/my-movies"
              className={`flex items-center gap-1.5 py-1 px-2 border-2 transition-all whitespace-nowrap ${
                isActive('/my-movies')
                  ? 'border-ink bg-ink text-paper shadow-brutal-sm'
                  : 'border-transparent hover:border-ink hover:bg-paper-card'
              }`}
            >
              <Film className="w-3.5 h-3.5 shrink-0" />
              <span>My Movies</span>
            </Link>

            <Link
              to="/watchlist"
              className={`flex items-center gap-1.5 py-1 px-2 border-2 transition-all whitespace-nowrap ${
                isActive('/watchlist')
                  ? 'border-ink bg-ink text-paper shadow-brutal-sm'
                  : 'border-transparent hover:border-ink hover:bg-paper-card'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 shrink-0" />
              <span>Watchlist</span>
            </Link>

            <Link
              to="/favorites"
              className={`flex items-center gap-1.5 py-1 px-2 border-2 transition-all whitespace-nowrap ${
                isActive('/favorites')
                  ? 'border-ink bg-ink text-paper shadow-brutal-sm'
                  : 'border-transparent hover:border-ink hover:bg-paper-card'
              }`}
            >
              <Heart className="w-3.5 h-3.5 shrink-0" />
              <span>Favorites</span>
            </Link>

            <Link
              to="/history"
              className={`flex items-center gap-1.5 py-1 px-2 border-2 transition-all whitespace-nowrap ${
                isActive('/history')
                  ? 'border-ink bg-ink text-paper shadow-brutal-sm'
                  : 'border-transparent hover:border-ink hover:bg-paper-card'
              }`}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>History</span>
            </Link>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop Search Button */}
            <button
              onClick={() => navigate('/search')}
              className="hidden lg:flex items-center gap-2 border-2 border-ink bg-paper-card px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink hover:shadow-brutal transition-all whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-ink shrink-0" />
              <span>SEARCH ARCHIVE...</span>
              <kbd className="bg-ink/10 px-1.5 py-0.5 text-[10px] font-bold border border-ink/20">⌘K</kbd>
            </button>

            {/* Account Icon Button */}
            <button
              onClick={() => navigate(user ? '/profile' : '/login')}
              className="flex items-center gap-1.5 border-2 border-ink bg-accent-yellow px-2.5 py-1.5 sm:px-3 sm:py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all cursor-pointer whitespace-nowrap"
              aria-label="Account details"
              title="Account Details"
            >
              <User className="w-4 h-4 shrink-0 text-ink" />
              <span className="hidden sm:inline max-w-[100px] truncate">
                {user ? user.email?.split('@')[0] || 'ACCOUNT' : 'SIGN IN'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
