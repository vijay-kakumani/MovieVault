import React, { useMemo } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { MovieGrid } from '../components/MovieGrid';
import { EmptyState } from '../components/EmptyState';
import { Movie } from '../types';

export const Favorites: React.FC = () => {
  const { libraryMovies, loading } = useLibrary();

  const favoriteMovies = useMemo(() => {
    return libraryMovies
      .filter(m => m.is_favorite)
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
          PERSONAL FILM ARCHIVE • FAVORITES
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-ink tracking-tight">
          Favorite Cinema ({favoriteMovies.length})
        </h1>
        <p className="font-mono text-xs text-ink-muted uppercase tracking-wider mt-2">
          Your personal hall of fame for extraordinary movies.
        </p>
      </div>

      {!loading && favoriteMovies.length === 0 ? (
        <EmptyState
          title="No Favorites Added Yet"
          description="Click the heart icon on any film entry to add it to your hall of fame favorites collection."
          actionText="EXPLORE DISCOVER CATALOG"
          actionLink="/discover"
        />
      ) : (
        <MovieGrid
          movies={favoriteMovies}
          title="HALL OF FAME FAVORITES"
          defaultView="grid"
        />
      )}
    </div>
  );
};
