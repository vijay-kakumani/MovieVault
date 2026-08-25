import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Plus, Check, Heart } from 'lucide-react';
import { Movie } from '../types';
import { MovieImage } from './MovieImage';
import { useLibrary } from '../context/LibraryContext';

interface MovieCardProps {
  movie: Movie;
  index?: number;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, index }) => {
  const { getMovieState, toggleWatchlist, toggleWatched, toggleFavorite } = useLibrary();
  const state = getMovieState(movie.imdbID);

  const rating = movie.imdbRating ? movie.imdbRating : null;

  return (
    <div className="group bg-paper-card border-2 border-ink shadow-brutal hover:shadow-brutal-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex flex-col justify-between select-none">
      {/* Poster Image Container */}
      <div className="relative overflow-hidden border-b-2 border-ink aspect-[2/3] bg-paper-dark">
        {index !== undefined && (
          <span className="absolute top-2 left-2 z-10 bg-ink text-paper font-mono text-xs font-bold px-2 py-0.5 border border-ink shadow-brutal-sm">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}

        {rating && (
          <span className="absolute top-2 right-2 z-10 bg-accent-yellow text-ink font-mono text-[10px] uppercase font-bold px-2 py-0.5 border border-ink shadow-brutal-sm flex items-center gap-1">
            <Star className="w-3 h-3 fill-ink" />
            <span>{rating}</span>
          </span>
        )}

        <Link to={`/movie/${movie.imdbID}`} className="block w-full h-full">
          <MovieImage
            src={movie.Poster}
            alt={movie.Title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
      </div>

      {/* Card Details & Metadata */}
      <div className="p-3.5 sm:p-4 flex flex-col justify-between flex-grow space-y-3">
        <div>
          <div className="flex justify-between items-baseline gap-2 mb-1">
            <h3 className="font-serif text-base sm:text-lg font-bold text-ink leading-tight line-clamp-1 group-hover:underline">
              <Link to={`/movie/${movie.imdbID}`}>{movie.Title}</Link>
            </h3>
          </div>
          <p className="font-mono text-[11px] sm:text-xs text-ink-muted uppercase tracking-wider">
            {movie.Year} • {movie.Type || 'MOVIE'}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 pt-2 border-t border-ink/15">
          <button
            onClick={() => toggleWatchlist(movie)}
            className={`flex-1 py-1.5 px-2 border border-ink font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-colors ${
              state.status === 'watchlist'
                ? 'bg-ink text-paper'
                : 'bg-paper hover:bg-paper-dark text-ink'
            }`}
            title="Watchlist"
          >
            {state.status === 'watchlist' ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Plus className="w-3.5 h-3.5 shrink-0" />}
            <span className="truncate">{state.status === 'watchlist' ? 'SAVED' : 'WATCH'}</span>
          </button>

          <button
            onClick={() => toggleWatched(movie)}
            className={`p-1.5 border border-ink font-mono text-[11px] font-bold uppercase transition-colors ${
              state.status === 'watched'
                ? 'bg-ink text-paper'
                : 'bg-paper hover:bg-paper-dark text-ink'
            }`}
            title="Mark as Watched"
          >
            <Check className="w-3.5 h-3.5 shrink-0" />
          </button>

          <button
            onClick={() => toggleFavorite(movie)}
            className={`p-1.5 border border-ink font-mono text-[11px] font-bold uppercase transition-colors ${
              state.isFavorite
                ? 'bg-accent-yellow text-ink'
                : 'bg-paper hover:bg-paper-dark text-ink'
            }`}
            title="Favorite"
          >
            <Heart className={`w-3.5 h-3.5 shrink-0 ${state.isFavorite ? 'fill-ink' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
};
