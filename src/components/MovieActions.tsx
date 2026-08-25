import React from 'react';
import { Plus, Check, Heart, Eye } from 'lucide-react';
import { Movie, MovieDetails } from '../types';
import { useLibrary } from '../context/LibraryContext';

interface MovieActionsProps {
  movie: Movie | MovieDetails;
  size?: 'normal' | 'large';
}

export const MovieActions: React.FC<MovieActionsProps> = ({ movie, size = 'normal' }) => {
  const { getMovieState, toggleWatchlist, toggleWatched, toggleFavorite } = useLibrary();
  const state = getMovieState(movie.imdbID);

  const isLarge = size === 'large';

  return (
    <div className={`w-full flex flex-col md:flex-row items-stretch md:items-center gap-3 select-none ${isLarge ? 'w-full' : ''}`}>
      
      {/* Watchlist Physical Button */}
      <button
        onClick={() => toggleWatchlist(movie)}
        className={`w-full md:w-auto border-2 border-ink font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg box-border cursor-pointer ${
          isLarge ? 'min-h-[52px] py-3.5 px-5 text-xs sm:text-sm md:flex-1' : 'min-h-[44px] py-2 px-4 text-xs'
        } ${
          state.status === 'watchlist'
            ? 'bg-ink text-paper'
            : 'bg-paper text-ink hover:bg-paper-dark'
        }`}
      >
        <Plus className="w-4 h-4 shrink-0" />
        <span className="truncate">{state.status === 'watchlist' ? 'WATCHLISTED' : 'ADD TO WATCHLIST'}</span>
      </button>

      {/* Watched Physical Button */}
      <button
        onClick={() => toggleWatched(movie)}
        className={`w-full md:w-auto border-2 border-ink font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg box-border cursor-pointer ${
          isLarge ? 'min-h-[52px] py-3.5 px-5 text-xs sm:text-sm' : 'min-h-[44px] py-2 px-4 text-xs'
        } ${
          state.status === 'watched'
            ? 'bg-ink text-paper'
            : 'bg-paper text-ink hover:bg-paper-dark'
        }`}
      >
        {state.status === 'watched' ? <Check className="w-4 h-4 shrink-0 text-accent-yellow" /> : <Eye className="w-4 h-4 shrink-0" />}
        <span className="truncate">{state.status === 'watched' ? 'WATCHED' : 'MARK WATCHED'}</span>
      </button>

      {/* Favorite Physical Heart Button */}
      <button
        onClick={() => toggleFavorite(movie)}
        className={`w-full md:w-auto border-2 border-ink font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg box-border cursor-pointer ${
          isLarge ? 'min-h-[52px] py-3.5 px-5 text-xs sm:text-sm' : 'min-h-[44px] py-2 px-4 text-xs'
        } ${
          state.isFavorite
            ? 'bg-accent-yellow text-ink border-ink'
            : 'bg-paper text-ink hover:bg-paper-dark'
        }`}
      >
        <Heart className={`w-4 h-4 shrink-0 ${state.isFavorite ? 'fill-ink' : ''}`} />
        <span className="truncate">{state.isFavorite ? 'FAVORITED' : 'FAVORITE'}</span>
      </button>

    </div>
  );
};
