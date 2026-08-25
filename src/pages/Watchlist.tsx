import React, { useMemo } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { MovieGrid } from '../components/MovieGrid';
import { EmptyState } from '../components/EmptyState';
import { Movie } from '../types';

export const Watchlist: React.FC = () => {
  const { libraryMovies, loading } = useLibrary();

  const watchlistMovies = useMemo(() => {
    return libraryMovies
      .filter(m => m.status === 'watchlist')
      .map(um => ({
        imdbID: um.imdb_id,
        Title: um.movie_title,
        Year: um.release_date,
        Type: 'movie',
        Poster: um.poster_url || '',
        imdbRating: um.rating ? String(um.rating) : undefined,
      } as Movie));
  }, [libraryMovies]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-20 select-none">
      <div className="border-b-2 border-ink pb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-muted font-bold block mb-1">
          PERSONAL FILM ARCHIVE • WATCHLIST
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-ink tracking-tight">
          Your Watchlist ({watchlistMovies.length})
        </h1>
        <p className="font-mono text-xs text-ink-muted uppercase tracking-wider mt-2">
          Films saved to watch later.
        </p>
      </div>

      {!loading && watchlistMovies.length === 0 ? (
        <EmptyState
          title="Your Watchlist is Empty"
          description="Never forget a movie title again. Search for movies discovered on social media and add them to your watchlist."
          actionText="SEARCH MOVIES TO WATCH"
          actionLink="/search"
        />
      ) : (
        <MovieGrid
          movies={watchlistMovies}
          title="SAVED TO WATCHLIST"
          defaultView="grid"
        />
      )}
    </div>
  );
};
