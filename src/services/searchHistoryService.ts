import { supabase, isSupabaseConfigured } from './supabase';
import { SearchHistoryItem } from '../types';

const SEARCH_HISTORY_LOCAL_KEY = 'movievault_search_history';

function getLocalHistory(): SearchHistoryItem[] {
  try {
    const raw = localStorage.getItem(SEARCH_HISTORY_LOCAL_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalHistory(items: SearchHistoryItem[]) {
  try {
    localStorage.setItem(SEARCH_HISTORY_LOCAL_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save search history locally', e);
  }
}

// Fetch search history for user
export async function getSearchHistory(userId?: string): Promise<SearchHistoryItem[]> {
  if (!userId || !isSupabaseConfigured) {
    return getLocalHistory();
  }

  try {
    const { data, error } = await supabase
      .from('search_history')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(30);

    if (error) {
      console.warn('Error fetching search history:', error.message);
      return getLocalHistory();
    }

    return data as SearchHistoryItem[];
  } catch (err) {
    return getLocalHistory();
  }
}

// Add a search query to search history
export async function addSearchQuery(userId: string | undefined, query: string): Promise<SearchHistoryItem | null> {
  const cleanQuery = query.trim();
  if (!cleanQuery) return null;

  const newItem: SearchHistoryItem = {
    id: `sh-${Date.now()}`,
    query: cleanQuery,
    created_at: new Date().toISOString(),
  };

  if (!userId || !isSupabaseConfigured) {
    const local = getLocalHistory();
    // Remove duplicate exact match if exists
    const filtered = local.filter(item => item.query.toLowerCase() !== cleanQuery.toLowerCase());
    filtered.unshift(newItem);
    saveLocalHistory(filtered.slice(0, 30));
    return newItem;
  }

  try {
    const { data, error } = await supabase
      .from('search_history')
      .insert({
        user_id: userId,
        query: cleanQuery,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.warn('Error inserting search history to Supabase:', error.message);
      const local = getLocalHistory();
      const filtered = local.filter(item => item.query.toLowerCase() !== cleanQuery.toLowerCase());
      filtered.unshift(newItem);
      saveLocalHistory(filtered.slice(0, 30));
      return newItem;
    }

    return data as SearchHistoryItem;
  } catch (err) {
    return newItem;
  }
}

// Remove an individual search history item
export async function deleteSearchItem(userId: string | undefined, itemId: string): Promise<void> {
  if (!userId || !isSupabaseConfigured || itemId.startsWith('sh-')) {
    const local = getLocalHistory();
    saveLocalHistory(local.filter(item => item.id !== itemId));
    return;
  }

  try {
    const { error } = await supabase
      .from('search_history')
      .delete()
      .eq('id', itemId)
      .eq('user_id', userId);

    if (error) {
      console.warn('Error deleting search history item:', error.message);
      const local = getLocalHistory();
      saveLocalHistory(local.filter(item => item.id !== itemId));
    }
  } catch (err) {
    console.error('Delete search item exception:', err);
  }
}

// Clear all search history for a user
export async function clearSearchHistory(userId?: string): Promise<void> {
  if (!userId || !isSupabaseConfigured) {
    saveLocalHistory([]);
    return;
  }

  try {
    const { error } = await supabase
      .from('search_history')
      .delete()
      .eq('user_id', userId);

    if (error) {
      console.warn('Error clearing search history:', error.message);
    }
    saveLocalHistory([]);
  } catch (err) {
    saveLocalHistory([]);
  }
}
