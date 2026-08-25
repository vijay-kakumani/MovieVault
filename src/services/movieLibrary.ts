import { supabase, isSupabaseConfigured } from './supabase';
import { UserMovie, MovieStatus } from '../types';

const LOCAL_STORAGE_KEY = 'movievault_local_library';

function getLocalLibrary(): UserMovie[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalLibrary(items: UserMovie[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save to local storage', e);
  }
}

// Fetch all saved movies for a user
export async function getUserMovies(userId?: string): Promise<UserMovie[]> {
  if (!userId || !isSupabaseConfigured) {
    return getLocalLibrary();
  }

  try {
    const { data, error } = await supabase
      .from('user_movies')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Error fetching user movies from Supabase:', error.message);
      return getLocalLibrary();
    }

    return data as UserMovie[];
  } catch (err) {
    console.warn('Supabase fetch exception:', err);
    return getLocalLibrary();
  }
}

// Save or update a movie in user's library using imdb_id
export async function saveUserMovie(
  userId: string | undefined,
  movie: {
    imdb_id: string;
    movie_title: string;
    poster_url: string | null;
    release_date: string;
    rating: number;
    status: MovieStatus;
    is_favorite: boolean;
  }
): Promise<UserMovie> {
  const payload: UserMovie = {
    imdb_id: movie.imdb_id,
    movie_title: movie.movie_title,
    poster_url: movie.poster_url,
    release_date: movie.release_date,
    rating: movie.rating,
    status: movie.status,
    is_favorite: movie.is_favorite,
    updated_at: new Date().toISOString(),
  };

  if (!userId || !isSupabaseConfigured) {
    const local = getLocalLibrary();
    const existingIndex = local.findIndex(m => m.imdb_id === movie.imdb_id);
    if (existingIndex >= 0) {
      local[existingIndex] = { ...local[existingIndex], ...payload };
    } else {
      local.unshift({ ...payload, id: `local-${Date.now()}`, created_at: new Date().toISOString() });
    }
    saveLocalLibrary(local);
    return payload;
  }

  try {
    // Upsert into Supabase user_movies table with ON CONFLICT (user_id, imdb_id)
    const { data, error } = await supabase
      .from('user_movies')
      .upsert(
        {
          user_id: userId,
          imdb_id: movie.imdb_id,
          movie_title: movie.movie_title,
          poster_url: movie.poster_url,
          release_date: movie.release_date,
          rating: movie.rating,
          status: movie.status,
          is_favorite: movie.is_favorite,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,imdb_id' }
      )
      .select()
      .single();

    if (error) {
      console.warn('Error saving user movie to Supabase:', error.message);
      const local = getLocalLibrary();
      const existingIndex = local.findIndex(m => m.imdb_id === movie.imdb_id);
      if (existingIndex >= 0) {
        local[existingIndex] = { ...local[existingIndex], ...payload };
      } else {
        local.unshift({ ...payload, id: `local-${Date.now()}` });
      }
      saveLocalLibrary(local);
      return payload;
    }

    return data as UserMovie;
  } catch (err) {
    console.error('Supabase save exception:', err);
    return payload;
  }
}

// Remove a movie from user's library using imdb_id
export async function removeUserMovie(userId: string | undefined, imdbId: string): Promise<void> {
  if (!userId || !isSupabaseConfigured) {
    const local = getLocalLibrary();
    const filtered = local.filter(m => m.imdb_id !== imdbId);
    saveLocalLibrary(filtered);
    return;
  }

  try {
    const { error } = await supabase
      .from('user_movies')
      .delete()
      .eq('user_id', userId)
      .eq('imdb_id', imdbId);

    if (error) {
      console.warn('Error deleting movie from Supabase:', error.message);
      const local = getLocalLibrary();
      const filtered = local.filter(m => m.imdb_id !== imdbId);
      saveLocalLibrary(filtered);
    }
  } catch (err) {
    console.error('Supabase remove exception:', err);
  }
}
