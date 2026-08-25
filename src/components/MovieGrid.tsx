import React, { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import { Movie } from '../types';
import { MovieCard } from './MovieCard';
import { MovieRow } from './MovieRow';

interface MovieGridProps {
  movies: Movie[];
  title?: string;
  subtitle?: string;
  defaultView?: 'grid' | 'list';
  showToggle?: boolean;
}

export const MovieGrid: React.FC<MovieGridProps> = ({
  movies,
  title,
  subtitle,
  defaultView = 'grid',
  showToggle = true,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>(defaultView);

  return (
    <section className="space-y-6 select-none">
      {/* Section Header with Editorial Border & View Mode Switcher */}
      {(title || showToggle) && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-2 border-ink pb-3 gap-4">
          <div>
            {title && (
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="font-mono text-xs text-ink-muted uppercase tracking-widest mt-1">
                {subtitle}
              </p>
            )}
          </div>

          {showToggle && (
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="font-mono text-[10px] uppercase font-bold text-ink-muted mr-1">VIEW:</span>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 border-2 border-ink font-mono text-xs font-bold transition-all shadow-brutal-sm ${
                  viewMode === 'grid' ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-paper-dark'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>

              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 border-2 border-ink font-mono text-xs font-bold transition-all shadow-brutal-sm ${
                  viewMode === 'list' ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-paper-dark'
                }`}
                title="Editorial List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Grid or List Layout */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {movies.map((movie, idx) => (
            <MovieCard key={movie.imdbID || idx} movie={movie} index={idx} />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {movies.map((movie, idx) => (
            <MovieRow key={movie.imdbID || idx} movie={movie} index={idx} />
          ))}
        </div>
      )}
    </section>
  );
};
