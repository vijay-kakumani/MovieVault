import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Calendar, Film, User as UserIcon, ArrowLeft, Trophy } from 'lucide-react';
import { MovieDetails as MovieDetailsType } from '../types';
import { getMovieDetails, getImageUrl } from '../services/omdb';
import { MovieActions } from '../components/MovieActions';
import { MovieHeroSkeleton } from '../components/LoadingSkeleton';

export const MovieDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<MovieDetailsType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadOmdbDetails() {
      if (!id) return;
      setLoading(true);
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (err) {
        console.error('Failed to load movie details from OMDb:', err);
      } finally {
        setLoading(false);
      }
    }
    loadOmdbDetails();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <MovieHeroSkeleton />
      </div>
    );
  }

  if (!movie || movie.Response === 'False') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center select-none">
        <div className="border-2 border-ink bg-paper-card p-8 sm:p-10 shadow-brutal max-w-xl mx-auto space-y-4">
          <h2 className="font-serif text-3xl font-bold text-ink">Movie Entry Not Found</h2>
          <p className="font-mono text-xs text-ink-muted uppercase">The requested IMDb ID "{id}" could not be located in OMDb.</p>
          <Link
            to="/discover"
            className="inline-block border-2 border-ink bg-ink text-paper px-6 py-2 font-mono text-xs font-bold uppercase shadow-brutal"
          >
            RETURN TO ARCHIVE SEARCH
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="pb-24 sm:pb-20 select-none">
      {/* Header Banner */}
      <div className="border-b-2 border-ink bg-paper-dark py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs font-bold uppercase shadow-brutal mb-4 sm:mb-6 hover:bg-accent-yellow transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO ARCHIVE</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-2 font-mono text-xs text-ink-muted uppercase font-bold">
            <span>IMDb RECORD: {movie.imdbID}</span>
            <span>•</span>
            <span>{movie.Rated || 'UNRATED'}</span>
            <span>•</span>
            <span>{movie.Runtime}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-6xl lg:text-7xl font-extrabold text-ink tracking-tight leading-[0.95] max-w-4xl">
            {movie.Title}
          </h1>

          <p className="font-mono text-xs text-ink-muted uppercase tracking-widest mt-2 sm:mt-3 font-bold">
            {movie.Year} • {movie.Genre}
          </p>
        </div>
      </div>

      {/* Main Content Layout (Responsive Single Column on Mobile, Asymmetric Grid on Desktop) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Poster Section (Top on mobile, Left column on desktop) */}
          <div className="md:col-span-4 space-y-6">
            <div className="border-2 border-ink bg-paper-card shadow-brutal overflow-hidden max-w-sm mx-auto md:max-w-none">
              <img
                src={getImageUrl(movie.Poster)}
                alt={movie.Title}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Brutalist OMDb Metadata Box */}
            <div className="border-2 border-ink bg-paper-card p-4 sm:p-5 shadow-brutal space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-ink/20">
                <span className="text-ink-muted uppercase font-bold">IMDb RATING:</span>
                <span className="bg-accent-yellow border border-ink text-ink font-bold px-2 py-0.5 text-sm flex items-center gap-1 shadow-brutal-sm">
                  <Star className="w-4 h-4 fill-ink" />
                  <span>{movie.imdbRating || 'N/A'} / 10</span>
                </span>
              </div>

              {movie.imdbVotes && (
                <div className="flex justify-between items-center pb-2 border-b border-ink/20">
                  <span className="text-ink-muted uppercase font-bold">IMDb VOTES:</span>
                  <span className="font-bold text-ink">{movie.imdbVotes}</span>
                </div>
              )}

              {movie.Metascore && movie.Metascore !== 'N/A' && (
                <div className="flex justify-between items-center pb-2 border-b border-ink/20">
                  <span className="text-ink-muted uppercase font-bold">METASCORE:</span>
                  <span className="bg-ink text-paper font-bold px-2 py-0.5 border border-ink">
                    {movie.Metascore} / 100
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center pb-2 border-b border-ink/20">
                <span className="text-ink-muted uppercase font-bold">RELEASED:</span>
                <span className="font-bold text-ink">{movie.Released || movie.Year}</span>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-ink/20">
                <span className="text-ink-muted uppercase font-bold">LANGUAGE:</span>
                <span className="font-bold text-ink text-right max-w-[180px] truncate">{movie.Language || 'N/A'}</span>
              </div>

              <div className="flex justify-between items-center pt-1">
                <span className="text-ink-muted uppercase font-bold">COUNTRY:</span>
                <span className="font-bold text-ink text-right max-w-[180px] truncate">{movie.Country || 'N/A'}</span>
              </div>
            </div>
          </div>

          {/* Details Section (Right column on desktop, following poster on mobile) */}
          <div className="md:col-span-8 space-y-8 sm:space-y-10">
            
            {/* Action Panel */}
            <div className="border-2 border-ink bg-paper-card p-4 sm:p-6 shadow-brutal space-y-4">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted block">
                ARCHIVE ACTIONS
              </span>
              <MovieActions movie={movie} size="large" />
            </div>

            {/* Plot Overview */}
            <div className="space-y-3">
              <h2 className="font-serif text-2xl font-bold text-ink border-b-2 border-ink pb-2">
                PLOT SYNOPSIS
              </h2>
              <p className="font-sans text-base sm:text-lg text-ink leading-relaxed font-normal">
                {movie.Plot || 'No plot summary available for this film entry.'}
              </p>
            </div>

            {/* Director & Writers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t-2 border-ink pt-6">
              <div className="space-y-1">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted block">
                  DIRECTOR
                </span>
                <p className="font-serif text-2xl font-bold text-ink">
                  {movie.Director || 'N/A'}
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted block">
                  WRITER(S)
                </span>
                <p className="font-sans text-base font-bold text-ink">
                  {movie.Writer || 'N/A'}
                </p>
              </div>
            </div>

            {/* Featured Cast */}
            {movie.Actors && (
              <div className="space-y-3 border-t-2 border-ink pt-6">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted block">
                  PRINCIPAL CAST
                </span>
                <p className="font-serif text-2xl font-bold text-ink leading-snug">
                  {movie.Actors}
                </p>
              </div>
            )}

            {/* Awards & Recognition */}
            {movie.Awards && movie.Awards !== 'N/A' && (
              <div className="border-2 border-ink bg-accent-yellow/20 p-4 sm:p-5 shadow-brutal space-y-2">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-ink shrink-0" />
                  AWARDS & RECOGNITION
                </span>
                <p className="font-mono text-xs sm:text-sm text-ink font-bold leading-relaxed">
                  {movie.Awards}
                </p>
              </div>
            )}

            {/* Multi-Source Ratings Breakdown */}
            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className="space-y-4 border-t-2 border-ink pt-6">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted block">
                  CRITIC & AUDIENCE SCORES
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {movie.Ratings.map((ratingItem, idx) => (
                    <div key={idx} className="border-2 border-ink bg-paper p-3.5 sm:p-4 shadow-brutal-sm text-center">
                      <span className="font-serif text-2xl font-extrabold text-ink block">
                        {ratingItem.Value}
                      </span>
                      <span className="font-mono text-[10px] text-ink-muted uppercase font-bold block mt-1">
                        {ratingItem.Source}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
