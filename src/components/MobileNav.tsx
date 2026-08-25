import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Bookmark, Film, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const MobileNav: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-paper border-t-2 border-ink shadow-brutal-xl py-1.5 px-2 select-none">
      <div className="flex justify-around items-center font-mono text-[10px] uppercase font-bold tracking-tight">
        <Link
          to="/"
          className={`flex flex-col items-center gap-1 py-1 px-2 border transition-all ${
            isActive('/') ? 'bg-ink text-paper border-ink shadow-brutal-sm' : 'text-ink border-transparent'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </Link>

        <Link
          to="/search"
          className={`flex flex-col items-center gap-1 py-1 px-2 border transition-all ${
            isActive('/search') ? 'bg-accent-yellow text-ink border-ink shadow-brutal-sm' : 'text-ink border-transparent'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Search</span>
        </Link>

        <Link
          to="/watchlist"
          className={`flex flex-col items-center gap-1 py-1 px-2 border transition-all ${
            isActive('/watchlist') ? 'bg-ink text-paper border-ink shadow-brutal-sm' : 'text-ink border-transparent'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Watchlist</span>
        </Link>

        <Link
          to="/my-movies"
          className={`flex flex-col items-center gap-1 py-1 px-2 border transition-all ${
            isActive('/my-movies') ? 'bg-ink text-paper border-ink shadow-brutal-sm' : 'text-ink border-transparent'
          }`}
        >
          <Film className="w-4 h-4" />
          <span>My Movies</span>
        </Link>

        <Link
          to={user ? '/profile' : '/login'}
          className={`flex flex-col items-center gap-1 py-1 px-2 border transition-all ${
            isActive('/profile') || isActive('/login') ? 'bg-ink text-paper border-ink shadow-brutal-sm' : 'text-ink border-transparent'
          }`}
        >
          <User className="w-4 h-4" />
          <span>{user ? 'Profile' : 'Sign In'}</span>
        </Link>
      </div>
    </nav>
  );
};
