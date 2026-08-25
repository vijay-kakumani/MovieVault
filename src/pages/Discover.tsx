import React, { useEffect, useState, useMemo } from 'react';
import { MovieGrid } from '../components/MovieGrid';
import { MovieGridSkeleton } from '../components/LoadingSkeleton';
import { SearchBar } from '../components/SearchBar';
import { Movie } from '../types';
import { searchMovies } from '../services/omdb';

const CATEGORY_TAGS = [
  'Batman',
  'Interstellar',
  'Avengers',
  'Harry Potter',
  'Spider-Man',
  'The Dark Knight',
  'Inception',
  'Star Wars',
  'Matrix',
  'Lord of the Rings',
];

export const Discover: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedTag, setSelectedTag] = useState<string>('Batman');
  const [sortBy, setSortBy] = useState<'default' | 'year'>('default');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadCategoryMovies() {
      setLoading(true);
      try {
        const response = await searchMovies(selectedTag, 1);
        if (response.Response === 'True' && response.Search) {
          setMovies(response.Search);
        } else {
          setMovies([]);
        }
      } catch (err) {
        console.error('Discover page search error:', err);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }
    loadCategoryMovies();
  }, [selectedTag]);

  const processedMovies = useMemo(() => {
    let result = [...movies];
    if (sortBy === 'year') {
      result.sort((a, b) => parseInt(b.Year || '0', 10) - parseInt(a.Year || '0', 10));
    }
    return result;
  }, [movies, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-20 select-none">
      {/* Page Header */}
      <div className="border-b-2 border-ink pb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-muted font-bold block mb-1">
          ARCHIVE INDEX • DISCOVER
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-ink tracking-tight">
          Browse the Catalog
        </h1>
        <p className="font-mono text-xs text-ink-muted uppercase tracking-wider mt-2">
          Explore films dynamically fetched from OMDb by topic or franchise.
        </p>
      </div>

      {/* Search Input Bar */}
      <SearchBar placeholder="Search any movie title across OMDb..." />

      {/* Category Chips & Sort Controls */}
      <div className="bg-paper-card border-2 border-ink p-4 sm:p-5 shadow-brutal space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase font-bold text-ink tracking-wider">
            FEATURED FRANCHISES & TOPICS:
          </span>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted uppercase font-bold">SORT BY:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-paper border-2 border-ink px-2.5 py-1 font-bold text-ink focus:outline-none shadow-brutal-sm cursor-pointer"
            >
              <option value="default">RELEVANCE</option>
              <option value="year">RELEASE YEAR</option>
            </select>
          </div>
        </div>

        {/* Topic Chips */}
        <div className="flex flex-wrap gap-2 pt-2">
          {CATEGORY_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`py-1 px-3 border-2 border-ink font-mono text-xs font-bold uppercase transition-all shadow-brutal-sm ${
                selectedTag === tag ? 'bg-accent-yellow text-ink' : 'bg-paper text-ink hover:bg-paper-dark'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Movies Grid / List */}
      {loading ? (
        <MovieGridSkeleton count={10} />
      ) : (
        <MovieGrid
          movies={processedMovies}
          title={`CATALOG RESULTS FOR "${selectedTag.toUpperCase()}" (${processedMovies.length})`}
          subtitle="DYNAMIC OMDB DATA"
          defaultView="grid"
        />
      )}
    </div>
  );
};
