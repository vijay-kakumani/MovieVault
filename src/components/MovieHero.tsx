import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowUpRight, Plus, Check, Heart } from 'lucide-react';
import { Movie } from '../types';
import { MovieImage } from './MovieImage';
import { useLibrary } from '../context/LibraryContext';
import { SearchBar } from './SearchBar';

interface MovieHeroProps {
  featuredMovie?: Movie;
}

export const MovieHero: React.FC<MovieHeroProps> = ({ featuredMovie }) => {
  const { getMovieState, toggleWatchlist, toggleWatched, toggleFavorite } = useLibrary();

  const movieState = featuredMovie ? getMovieState(featuredMovie.imdbID) : { isSaved: false, status: null, isFavorite: false };

  return (
    <section className="border-b-2 border-ink py-6 sm:py-12 bg-paper select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheader Line - Responsive & Clean */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-4 border-b-2 border-ink mb-6 sm:mb-8 font-mono text-[10px] sm:text-xs uppercase tracking-wider font-bold">
          <span className="text-ink-muted truncate">
            RECENT RELEASES • 2025/2026
          </span>
          <span className="text-ink hidden sm:inline">
            VOL. 2026 EDITION
          </span>
        </div>

        {/* Asymmetric Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">
          
          {/* Left Column: Headlines & Search */}
          <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-5 sm:space-y-8">
            <div>
              <span className="inline-block border border-ink bg-accent-yellow px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink mb-3 sm:mb-4 shadow-brutal-sm">
                DISCOVERED • 2026
              </span>
              
              <h1 className="font-serif text-3xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-ink leading-[1.05] mb-4 sm:mb-6">
                Never lose <br className="hidden sm:inline" />
                a movie you <br className="hidden sm:inline" />
                <span className="italic underline decoration-accent-yellow decoration-4">discovered.</span>
              </h1>

              <p className="text-sm sm:text-xl text-ink-muted font-mono max-w-xl leading-relaxed">
                Search any movie title across the global IMDb database and save it directly to your personal film vault.
              </p>
            </div>

            {/* Integrated Brutalist Search Box */}
            <div className="pt-1 sm:pt-4">
              <SearchBar placeholder="Search movie title... (e.g. Superman, Batman)" />
            </div>
          </div>

          {/* Right Column: Featured Movie Spotlight */}
          {featuredMovie && (
            <div className="lg:col-span-5 bg-paper-card border-2 border-ink p-4 sm:p-5 shadow-brutal hover:shadow-brutal-lg transition-all relative">
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-ink/20 font-mono text-xs uppercase tracking-wider text-ink-muted font-bold">
                <span className="truncate">01 / FEATURED RECENT RELEASE</span>
                {featuredMovie.imdbRating && (
                  <span className="text-ink bg-accent-yellow px-1.5 py-0.5 border border-ink text-[10px] shrink-0">
                    ★ {featuredMovie.imdbRating}
                  </span>
                )}
              </div>

              <Link to={`/movie/${featuredMovie.imdbID}`} className="group block relative overflow-hidden border-2 border-ink mb-4 aspect-[2/3] bg-paper-dark max-w-xs sm:max-w-none mx-auto">
                <MovieImage
                  src={featuredMovie.Poster}
                  alt={featuredMovie.Title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-ink/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-paper text-ink font-mono text-xs font-bold uppercase px-4 py-2 border-2 border-ink shadow-brutal flex items-center gap-1.5">
                    VIEW ENTRY ({featuredMovie.imdbID}) <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>

              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink hover:underline">
                      <Link to={`/movie/${featuredMovie.imdbID}`}>{featuredMovie.Title}</Link>
                    </h2>
                    <p className="font-mono text-xs text-ink-muted uppercase mt-1">
                      {featuredMovie.Year} • IMDb ID: {featuredMovie.imdbID}
                    </p>
                  </div>
                </div>

                {/* Quick Action Physical Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2">
                  <button
                    onClick={() => toggleWatchlist(featuredMovie)}
                    className={`flex-1 py-2.5 px-3 border-2 border-ink font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-brutal-sm ${
                      movieState.status === 'watchlist'
                        ? 'bg-ink text-paper'
                        : 'bg-paper hover:bg-paper-dark text-ink'
                    }`}
                  >
                    {movieState.status === 'watchlist' ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Plus className="w-3.5 h-3.5 shrink-0" />}
                    <span>{movieState.status === 'watchlist' ? 'WATCHLISTED' : 'ADD TO WATCHLIST'}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleWatched(featuredMovie)}
                      className={`flex-1 sm:flex-none py-2.5 px-3 border-2 border-ink font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all shadow-brutal-sm ${
                        movieState.status === 'watched'
                          ? 'bg-ink text-paper'
                          : 'bg-paper hover:bg-paper-dark text-ink'
                      }`}
                      title="Mark as Watched"
                    >
                      <Check className="w-4 h-4 shrink-0" />
                    </button>

                    <button
                      onClick={() => toggleFavorite(featuredMovie)}
                      className={`flex-1 sm:flex-none py-2.5 px-3 border-2 border-ink font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all shadow-brutal-sm ${
                        movieState.isFavorite
                          ? 'bg-accent-yellow text-ink'
                          : 'bg-paper hover:bg-paper-dark text-ink'
                      }`}
                      title="Add to Favorites"
                    >
                      <Heart className={`w-4 h-4 shrink-0 ${movieState.isFavorite ? 'fill-ink' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
