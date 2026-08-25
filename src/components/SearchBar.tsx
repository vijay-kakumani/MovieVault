import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, X, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { addSearchQuery } from '../services/searchHistoryService';

interface SearchBarProps {
  initialValue?: string;
  autoFocus?: boolean;
  placeholder?: string;
  onSearchSubmit?: (query: string) => void;
  onQueryChange?: (query: string) => void;
  loading?: boolean;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  initialValue = '',
  autoFocus = false,
  placeholder = 'Search movie title... (e.g. Batman, Superman)',
  onSearchSubmit,
  onQueryChange,
  loading = false,
  className = '',
}) => {
  const [query, setQuery] = useState(initialValue);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (onQueryChange) {
      onQueryChange(val);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanQuery = query.trim();
    if (!cleanQuery) return;

    addSearchQuery(user?.id, cleanQuery);

    if (onSearchSubmit) {
      onSearchSubmit(cleanQuery);
    } else {
      navigate(`/search?q=${encodeURIComponent(cleanQuery)}`);
    }
  };

  const handleClear = () => {
    setQuery('');
    if (onQueryChange) {
      onQueryChange('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`w-full relative select-none ${className}`}>
      <div className="border-2 border-ink bg-paper-card p-3 sm:p-5 shadow-brutal hover:shadow-brutal-lg transition-shadow">
        <label className="block text-[10px] font-mono uppercase tracking-widest text-ink-muted mb-2 font-bold flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5 text-ink shrink-0" />
            <span>SEARCH THE ARCHIVE</span>
          </span>
          {loading && (
            <span className="flex items-center gap-1 text-ink text-[10px] font-bold animate-pulse">
              <Loader2 className="w-3 h-3 animate-spin text-ink shrink-0" />
              <span>SEARCHING...</span>
            </span>
          )}
        </label>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
          <div className="relative flex-grow flex items-center">
            <input
              type="text"
              value={query}
              onChange={handleChange}
              placeholder={placeholder}
              autoFocus={autoFocus}
              className="w-full bg-paper border border-ink/20 sm:border-none p-2.5 sm:p-0 text-ink font-serif text-base sm:text-2xl font-bold placeholder:text-ink-muted/50 focus:outline-none pr-8 sm:pr-0"
            />
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-2 sm:static p-1 text-ink hover:bg-ink/10 transition-colors"
                aria-label="Clear input"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={!query.trim()}
            className="w-full sm:w-auto min-h-[44px] border-2 border-ink bg-ink text-paper px-4 py-2 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-brutal-sm hover:bg-accent-yellow hover:text-ink disabled:opacity-40 disabled:hover:bg-ink disabled:hover:text-paper transition-all shrink-0 cursor-pointer"
          >
            <span>SEARCH</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </form>
  );
};
