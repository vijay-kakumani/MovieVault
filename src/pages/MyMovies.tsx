import React, { useState, useMemo } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { MovieGrid } from '../components/MovieGrid';
import { EmptyState } from '../components/EmptyState';
import { MovieCardSkeleton } from '../components/LoadingSkeleton';
import { LibraryFilterTab, Movie } from '../types';

export const MyMovies: React.FC = () => {
  const { libraryMovies, loading } = useLibrary();
  const [activeTab, setActiveTab] = useState<LibraryFilterTab>('all');

  // Convert UserMovie array to Movie interface array for MovieGrid
  const convertedMovies = useMemo(() => {
    let filtered = [...libraryMovies];

    if (activeTab === 'watchlist') {
      filtered = filtered.filter(m => m.status === 'watchlist');
    } else if (activeTab === 'watched') {
      filtered = filtered.filter(m => m.status === 'watched');
    } else if (activeTab === 'favorites') {
      filtered = filtered.filter(m => m.is_favorite);
    }

    return filtered.map(um => ({
      imdbID: um.imdb_id,
      Title: um.movie_title,
      Year: um.release_date,
      Type: 'movie',
      Poster: um.poster_url || '',
      imdbRating: um.rating ? String(um.rating) : undefined,
    } as Movie));
  }, [libraryMovies, activeTab]);

  const counts = useMemo(() => ({
    all: libraryMovies.length,
    watchlist: libraryMovies.filter(m => m.status === 'watchlist').length,
    watched: libraryMovies.filter(m => m.status === 'watched').length,
    favorites: libraryMovies.filter(m => m.is_favorite).length,
  }), [libraryMovies]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-20 select-none">
      {/* Header */}
      <div className="border-b-2 border-ink pb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-muted font-bold block mb-1">
          PERSONAL FILM ARCHIVE • MY MOVIES
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-extrabold text-ink tracking-tight leading-[0.95]">
          The Films You <br />
          Don't Want to Forget.
        </h1>
      </div>

      {/* Filter Tabs Header */}
      <div className="flex flex-wrap items-center gap-3 border-b-2 border-ink pb-4">
        <button
          onClick={() => setActiveTab('all')}
          className={`py-2 px-4 border-2 border-ink font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-brutal-sm ${
            activeTab === 'all'
              ? 'bg-ink text-paper'
              : 'bg-paper text-ink hover:bg-paper-dark'
          }`}
        >
          ALL ({counts.all})
        </button>

        <button
          onClick={() => setActiveTab('watchlist')}
          className={`py-2 px-4 border-2 border-ink font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-brutal-sm ${
            activeTab === 'watchlist'
              ? 'bg-ink text-paper'
              : 'bg-paper text-ink hover:bg-paper-dark'
          }`}
        >
          WATCHLIST ({counts.watchlist})
        </button>

        <button
          onClick={() => setActiveTab('watched')}
          className={`py-2 px-4 border-2 border-ink font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-brutal-sm ${
            activeTab === 'watched'
              ? 'bg-ink text-paper'
              : 'bg-paper text-ink hover:bg-paper-dark'
          }`}
        >
          WATCHED ({counts.watched})
        </button>

        <button
          onClick={() => setActiveTab('favorites')}
          className={`py-2 px-4 border-2 border-ink font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-brutal-sm ${
            activeTab === 'favorites'
              ? 'bg-accent-yellow text-ink'
              : 'bg-paper text-ink hover:bg-paper-dark'
          }`}
        >
          FAVORITES ♡ ({counts.favorites})
        </button>
      </div>

      {/* Library Grid or Empty State */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          <MovieCardSkeleton />
          <MovieCardSkeleton />
          <MovieCardSkeleton />
          <MovieCardSkeleton />
        </div>
      ) : convertedMovies.length === 0 ? (
        <EmptyState
          title={`Your ${activeTab.toUpperCase()} is Empty`}
          description={
            activeTab === 'all'
              ? 'You have not saved any movies to your personal archive yet. Search for movies you discover and add them to your collection.'
              : `You do not have any films marked as ${activeTab} yet.`
          }
          actionText="DISCOVER FILMS TO SAVE"
          actionLink="/discover"
          icon="film"
        />
      ) : (
        <MovieGrid
          movies={convertedMovies}
          title={`ARCHIVED TITLES (${convertedMovies.length})`}
          subtitle={`FILTER: ${activeTab.toUpperCase()}`}
          defaultView="grid"
          showToggle={true}
        />
      )}
    </div>
  );
};
