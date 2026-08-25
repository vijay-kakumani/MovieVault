import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { MovieHero } from '../components/MovieHero';
import { MovieGrid } from '../components/MovieGrid';
import { MovieHeroSkeleton, MovieGridSkeleton } from '../components/LoadingSkeleton';
import { Movie, SearchHistoryItem } from '../types';
import { getRecentReleases } from '../services/omdb';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';
import { getSearchHistory } from '../services/searchHistoryService';

export const Home: React.FC = () => {
  const { user } = useAuth();
  const { libraryMovies } = useLibrary();
  const navigate = useNavigate();

  const [recentReleases, setRecentReleases] = useState<Movie[]>([]);
  const [recentSearches, setRecentSearches] = useState<SearchHistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadHomeData() {
      setLoading(true);
      try {
        const [movies, history] = await Promise.all([
          getRecentReleases(),
          getSearchHistory(user?.id),
        ]);
        setRecentReleases(movies);
        setRecentSearches(history.slice(0, 6));
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, [user?.id]);

  const featuredMovie = recentReleases[0];

  // Convert saved library items to Movie format for display on Home page
  const savedMoviesForHome: Movie[] = libraryMovies.slice(0, 5).map(um => ({
    imdbID: um.imdb_id,
    Title: um.movie_title,
    Year: um.release_date,
    Type: 'movie',
    Poster: um.poster_url || '',
    imdbRating: um.rating ? String(um.rating) : undefined,
  }));

  return (
    <div className="space-y-10 sm:space-y-14 pb-24 sm:pb-16 select-none">
      {/* Editorial Hero Section with Search */}
      {loading ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
          <MovieHeroSkeleton />
        </div>
      ) : (
        <MovieHero featuredMovie={featuredMovie} />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* RECENT SEARCHES SECTION */}
        {recentSearches.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b-2 border-ink pb-3">
              <div>
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-ink-muted font-bold block">
                  USER LOGS
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-ink">
                  RECENT SEARCHES
                </h2>
              </div>

              <Link
                to="/history"
                className="font-mono text-xs font-bold text-ink uppercase underline hover:text-accent-yellow flex items-center gap-1"
              >
                VIEW ALL <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {recentSearches.map(item => (
                <button
                  key={item.id}
                  onClick={() => navigate(`/search?q=${encodeURIComponent(item.query)}`)}
                  className="bg-paper-card border-2 border-ink p-3 shadow-brutal hover:shadow-brutal-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all text-left group"
                >
                  <div className="flex items-center gap-1.5 text-ink-muted mb-1 font-mono text-[10px] font-bold">
                    <Clock className="w-3 h-3 text-ink shrink-0" />
                    <span className="truncate">
                      {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <span className="font-serif text-sm sm:text-base font-bold text-ink group-hover:underline truncate block">
                    {item.query}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* YOUR SAVED MOVIES SECTION */}
        {savedMoviesForHome.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b-2 border-ink pb-3">
              <div>
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-ink-muted font-bold block">
                  PERSONAL ARCHIVE
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-ink">
                  YOUR SAVED MOVIES
                </h2>
              </div>

              <Link
                to="/my-movies"
                className="font-mono text-xs font-bold text-ink uppercase underline hover:text-accent-yellow flex items-center gap-1"
              >
                OPEN LIBRARY ({libraryMovies.length}) <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <MovieGrid movies={savedMoviesForHome} defaultView="grid" showToggle={false} />
          </section>
        )}

        {/* NEW & RECENT RELEASES SECTION (2025-2026) */}
        {loading ? (
          <MovieGridSkeleton count={10} />
        ) : (
          <MovieGrid
            movies={recentReleases}
            title="RECENT RELEASES (2025–2026)"
            subtitle="CURRENT & UPCOMING TITLES FETCHED DYNAMICALLY FROM OMDB"
            defaultView="grid"
            showToggle={true}
          />
        )}
      </div>
    </div>
  );
};
