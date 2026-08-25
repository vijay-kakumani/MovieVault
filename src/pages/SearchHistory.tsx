import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Search, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { SearchHistoryItem } from '../types';
import { getSearchHistory, deleteSearchItem, clearSearchHistory } from '../services/searchHistoryService';
import { EmptyState } from '../components/EmptyState';

export const SearchHistory: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const data = await getSearchHistory(user?.id);
      setHistory(data);
    } catch (e) {
      console.error('Error fetching search history:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [user?.id]);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteSearchItem(user?.id, id);
    await fetchHistory();
  };

  const handleClearAll = async () => {
    if (window.confirm('Are you sure you want to clear your entire search history?')) {
      await clearSearchHistory(user?.id);
      await fetchHistory();
    }
  };

  const handleQueryClick = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  // Group search history by day
  const groupedHistory = useMemo(() => {
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    const groups: { [key: string]: SearchHistoryItem[] } = {
      TODAY: [],
      YESTERDAY: [],
      EARLIER: [],
    };

    history.forEach(item => {
      const itemDate = new Date(item.created_at).toDateString();
      if (itemDate === today) {
        groups.TODAY.push(item);
      } else if (itemDate === yesterday) {
        groups.YESTERDAY.push(item);
      } else {
        groups.EARLIER.push(item);
      }
    });

    return groups;
  }, [history]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-20 select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-2 border-ink pb-6 gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted font-bold block mb-1">
            USER LOGS • SEARCH HISTORY
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-ink tracking-tight">
            Recent Queries
          </h1>
        </div>

        {history.length > 0 && (
          <button
            onClick={handleClearAll}
            className="border-2 border-ink bg-paper px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-brutal hover:bg-ink hover:text-paper transition-all flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Trash2 className="w-4 h-4" />
            <span>CLEAR ALL HISTORY</span>
          </button>
        )}
      </div>

      {loading ? (
        <div className="border-2 border-ink bg-paper-card p-6 shadow-brutal animate-pulse space-y-4">
          <div className="h-4 bg-ink/10 w-1/4" />
          <div className="h-10 bg-ink/15 w-full" />
          <div className="h-10 bg-ink/15 w-full" />
        </div>
      ) : history.length === 0 ? (
        <EmptyState
          title="No Search History Recorded"
          description="When you search for movie titles, your query history will be logged here for quick retrieval."
          actionText="PERFORM A MOVIE SEARCH"
          actionLink="/search"
          icon="search"
        />
      ) : (
        <div className="space-y-10">
          {Object.entries(groupedHistory).map(([label, items]) => {
            if (items.length === 0) return null;
            return (
              <div key={label} className="space-y-4">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted block border-b border-ink/20 pb-1">
                  {label}
                </span>

                <div className="space-y-2">
                  {items.map(item => {
                    const timeStr = new Date(item.created_at).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    });

                    return (
                      <div
                        key={item.id}
                        onClick={() => handleQueryClick(item.query)}
                        className="group bg-paper-card border-2 border-ink p-3.5 shadow-brutal hover:shadow-brutal-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <span className="font-mono text-xs font-bold text-ink-muted w-14">
                            {timeStr}
                          </span>
                          <span className="font-serif text-xl font-bold text-ink group-hover:underline">
                            {item.query}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-ink-muted uppercase opacity-0 group-hover:opacity-100 transition-opacity hidden sm:inline flex items-center gap-1">
                            RE-RUN SEARCH <ArrowRight className="w-3.5 h-3.5 inline" />
                          </span>

                          <button
                            onClick={(e) => handleDelete(item.id, e)}
                            className="p-1 border border-ink hover:bg-ink hover:text-paper text-ink transition-colors"
                            title="Delete log"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
