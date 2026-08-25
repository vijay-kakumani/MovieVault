import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Plus, Check, Heart } from 'lucide-react';
import { Movie } from '../types';
import { MovieImage } from './MovieImage';
import { useLibrary } from '../context/LibraryContext';

interface MovieRowProps {
  movie: Movie;
  index: number;
}

export const MovieRow: React.FC<MovieRowProps> = ({ movie, index }) => {
  const { getMovieState, toggleWatchlist, toggleWatched, toggleFavorite } = useLibrary();
  const state = getMovieState(movie.imdbID);

  return (
    <div className="group bg-paper-card border-2 border-ink p-3 sm:p-4 shadow-brutal hover:shadow-brutal-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center justify-between gap-3 sm:gap-4 select-none">
      
      {/* Index & Poster & Title */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <span className="font-mono text-xs sm:text-sm font-bold text-ink-muted w-5 sm:w-6 text-center shrink-0">
          {String(index + 1).padStart(2, '0')}
        </span>

        <Link to={`/movie/${movie.imdbID}`} className="shrink-0 border-2 border-ink overflow-hidden block w-12 h-16 sm:w-14 sm:h-20 bg-paper-dark">
          <MovieImage
            src={movie.Poster}
            alt={movie.Title}
            className="w-full h-full object-cover transition-transform group-hover:scale-105"
          />
        </Link>

        <div className="min-w-0">
          <h3 className="font-serif text-base sm:text-xl font-bold text-ink truncate group-hover:underline">
            <Link to={`/movie/${movie.imdbID}`}>{movie.Title}</Link>
          </h3>
          <p className="font-mono text-[10px] sm:text-xs text-ink-muted uppercase tracking-wider mt-0.5 truncate">
            {movie.Year} • {movie.Type || 'MOVIE'} • {movie.imdbID}
          </p>
          {movie.imdbRating && (
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-accent-yellow border border-ink text-ink font-mono text-[10px] font-bold px-1.5 py-0.2 flex items-center gap-1">
                <Star className="w-3 h-3 fill-ink shrink-0" />
                <span>★ {movie.imdbRating}</span>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Row Quick Action Buttons */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          onClick={() => toggleWatchlist(movie)}
          className={`py-1.5 px-2.5 sm:px-3 border-2 border-ink font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-brutal-sm ${
            state.status === 'watchlist'
              ? 'bg-ink text-paper'
              : 'bg-paper hover:bg-paper-dark text-ink'
          }`}
        >
          {state.status === 'watchlist' ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Plus className="w-3.5 h-3.5 shrink-0" />}
          <span className="hidden sm:inline">{state.status === 'watchlist' ? 'WATCHLISTED' : 'ADD TO WATCHLIST'}</span>
        </button>

        <button
          onClick={() => toggleWatched(movie)}
          className={`p-1.5 sm:px-2 border-2 border-ink font-mono text-xs font-bold uppercase transition-all shadow-brutal-sm ${
            state.status === 'watched'
              ? 'bg-ink text-paper'
              : 'bg-paper hover:bg-paper-dark text-ink'
          }`}
          title="Watched"
        >
          <Check className="w-4 h-4 shrink-0" />
        </button>

        <button
          onClick={() => toggleFavorite(movie)}
          className={`p-1.5 sm:px-2 border-2 border-ink font-mono text-xs font-bold uppercase transition-all shadow-brutal-sm ${
            state.isFavorite
              ? 'bg-accent-yellow text-ink'
              : 'bg-paper hover:bg-paper-dark text-ink'
          }`}
          title="Favorite"
        >
          <Heart className={`w-4 h-4 shrink-0 ${state.isFavorite ? 'fill-ink' : ''}`} />
        </button>
      </div>
    </div>
  );
};
