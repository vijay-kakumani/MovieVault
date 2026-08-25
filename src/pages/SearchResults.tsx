import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Key } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { MovieGrid } from '../components/MovieGrid';
import { MovieGridSkeleton } from '../components/LoadingSkeleton';
import { EmptyState } from '../components/EmptyState';
import { Pagination } from '../components/Pagination';
import { Movie } from '../types';
import { searchMovies, isOmdbConfigured } from '../services/omdb';

export const SearchResults: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const queryParam = searchParams.get('q') || searchParams.get('s') || searchParams.get('query') || '';
  const pageParam = parseInt(searchParams.get('page') || '1', 10);

  const [inputQuery, setInputQuery] = useState<string>(queryParam);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [totalResults, setTotalResults] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Ref to hold current AbortController for race condition prevention
  const abortControllerRef = useRef<AbortController | null>(null);

  // Synchronize inputQuery with URL queryParam on load or URL change
  useEffect(() => {
    setInputQuery(queryParam);
  }, [queryParam]);

  // Debounced search effect (450ms)
  useEffect(() => {
    const cleanQuery = inputQuery.trim();

    // Condition: Search only starts when query contains at least 2 characters
    if (cleanQuery.length < 2) {
      setMovies([]);
      setTotalPages(0);
      setTotalResults(0);
      setErrorMessage(null);
      setLoading(false);
      return;
    }

    setLoading(true);

    const timer = setTimeout(async () => {
      // Abort any existing in-flight request to prevent race conditions
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      setErrorMessage(null);

      try {
        const response = await searchMovies(cleanQuery, pageParam, controller.signal);
        
        // Only update state if request was not aborted
        if (!controller.signal.aborted) {
          if (response.Response === 'True' && response.Search) {
            setMovies(response.Search);
            const totalRes = parseInt(response.totalResults || '0', 10);
            setTotalResults(totalRes);
            setTotalPages(response.totalPages || Math.ceil(totalRes / 10));
          } else {
            setMovies([]);
            setTotalPages(0);
            setTotalResults(0);
            if (response.Error && isOmdbConfigured) {
              setErrorMessage(response.Error);
            }
          }
        }
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          console.error('Dynamic OMDb search error:', err);
          setErrorMessage('Search query failed due to a network error.');
          setMovies([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 450); // 450ms debounce

    return () => {
      clearTimeout(timer);
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [inputQuery, pageParam]);

  const handleQueryChange = (val: string) => {
    setInputQuery(val);
    if (val.trim().length >= 2) {
      setSearchParams({ q: val.trim(), page: '1' }, { replace: true });
    } else if (val.trim() === '') {
      setSearchParams({}, { replace: true });
    }
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams({ q: inputQuery.trim(), page: String(newPage) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (submittedQuery: string) => {
    setInputQuery(submittedQuery);
    setSearchParams({ q: submittedQuery.trim(), page: '1' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 pb-24 select-none">
      {/* Header */}
      <div className="border-b-2 border-ink pb-4 sm:pb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-muted font-bold block mb-1">
          REAL-TIME MOVIE SEARCH • OMDB DATABASE
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-ink tracking-tight uppercase">
          {inputQuery.trim().length >= 2 ? inputQuery.trim() : 'Search the Archive'}
        </h1>
        {inputQuery.trim().length >= 2 && (
          <p className="font-mono text-xs text-ink-muted uppercase tracking-wider mt-2 font-bold">
            {totalResults} RESULTS FOUND FOR "{inputQuery.trim().toUpperCase()}"
            {totalPages > 1 && ` • PAGE ${pageParam} OF ${totalPages}`}
          </p>
        )}
      </div>

      {/* Real-time Search Input Box */}
      <SearchBar
        initialValue={inputQuery}
        autoFocus={!queryParam}
        onQueryChange={handleQueryChange}
        onSearchSubmit={handleSearchSubmit}
        loading={loading}
      />

      {/* OMDb API Key Warning Banner if unconfigured */}
      {!isOmdbConfigured && (
        <div className="border-2 border-ink bg-accent-yellow/40 p-4 sm:p-5 shadow-brutal flex items-start gap-3.5">
          <Key className="w-6 h-6 text-ink shrink-0 mt-0.5" />
          <div className="font-mono text-xs space-y-1">
            <span className="font-bold text-ink uppercase block text-sm">
              OMDb API KEY REQUIRED FOR LIVE MOVIE SEARCH
            </span>
            <p className="text-ink-muted leading-relaxed">
              To search the OMDb movie database, generate a free API key at{' '}
              <a
                href="https://www.omdbapi.com/apikey.aspx"
                target="_blank"
                rel="noreferrer"
                className="underline font-bold text-ink hover:text-ink-muted"
              >
                omdbapi.com
              </a>{' '}
              and add it to your <code className="bg-paper px-1 py-0.5 border border-ink font-bold">.env</code> file as{' '}
              <code className="bg-paper px-1 py-0.5 border border-ink font-bold">VITE_OMDB_API_KEY=your_key_here</code>.
            </p>
          </div>
        </div>
      )}

      {/* Error Message Display */}
      {errorMessage && isOmdbConfigured && (
        <div className="border-2 border-ink bg-red-100 p-4 shadow-brutal flex items-center gap-3 font-mono text-xs text-red-900 font-bold uppercase">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-700" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Search Results Display */}
      {loading && movies.length === 0 ? (
        <MovieGridSkeleton count={8} />
      ) : inputQuery.trim().length >= 2 && movies.length === 0 && !loading ? (
        <EmptyState
          title="NO MOVIES FOUND"
          description="Try another movie title."
          actionText="BROWSE DISCOVER CATALOG"
          actionLink="/discover"
          icon="search"
        />
      ) : movies.length > 0 ? (
        <>
          <MovieGrid
            movies={movies}
            title={`${totalResults} RESULTS FOR "${inputQuery.trim().toUpperCase()}"`}
            subtitle={`PAGE ${pageParam} OF ${totalPages} • OMDB LIVE SEARCH`}
            defaultView="list"
            showToggle={true}
          />

          {/* Dynamic Pagination Controls */}
          <Pagination
            currentPage={pageParam}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      ) : null}
    </div>
  );
};
