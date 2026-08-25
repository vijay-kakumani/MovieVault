import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { UserMovie, Movie, MovieDetails, MovieStatus } from '../types';
import { getUserMovies, saveUserMovie, removeUserMovie } from '../services/movieLibrary';

interface MovieState {
  isSaved: boolean;
  status: MovieStatus | null;
  isFavorite: boolean;
  userMovie?: UserMovie;
}

interface LibraryContextType {
  libraryMovies: UserMovie[];
  loading: boolean;
  getMovieState: (imdbId: string) => MovieState;
  toggleWatchlist: (movie: Movie | MovieDetails) => Promise<void>;
  toggleWatched: (movie: Movie | MovieDetails) => Promise<void>;
  toggleFavorite: (movie: Movie | MovieDetails) => Promise<void>;
  removeFromLibrary: (imdbId: string) => Promise<void>;
  refreshLibrary: () => Promise<void>;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  pendingActionText: string;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export const LibraryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [libraryMovies, setLibraryMovies] = useState<UserMovie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [pendingActionText, setPendingActionText] = useState<string>('save this movie');

  const fetchLibrary = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getUserMovies(user?.id);
      setLibraryMovies(data);
    } catch (e) {
      console.error('Error loading user library:', e);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchLibrary();
  }, [fetchLibrary]);

  const getMovieState = (imdbId: string): MovieState => {
    const found = libraryMovies.find(m => m.imdb_id === imdbId);
    if (!found) {
      return { isSaved: false, status: null, isFavorite: false };
    }
    return {
      isSaved: true,
      status: found.status,
      isFavorite: found.is_favorite,
      userMovie: found,
    };
  };

  const ensureMovieData = (movie: Movie | MovieDetails) => {
    const ratingVal = 'imdbRating' in movie && movie.imdbRating ? parseFloat(movie.imdbRating) : 0;
    return {
      imdb_id: movie.imdbID,
      movie_title: movie.Title,
      poster_url: movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null,
      release_date: movie.Year || '',
      rating: isNaN(ratingVal) ? 0 : ratingVal,
    };
  };

  const toggleWatchlist = async (movie: Movie | MovieDetails) => {
    const currentState = getMovieState(movie.imdbID);
    const base = ensureMovieData(movie);

    if (currentState.status === 'watchlist') {
      await removeUserMovie(user?.id, movie.imdbID);
    } else {
      await saveUserMovie(user?.id, {
        ...base,
        status: 'watchlist',
        is_favorite: currentState.isFavorite,
      });
    }
    await fetchLibrary();
  };

  const toggleWatched = async (movie: Movie | MovieDetails) => {
    const currentState = getMovieState(movie.imdbID);
    const base = ensureMovieData(movie);

    if (currentState.status === 'watched') {
      await removeUserMovie(user?.id, movie.imdbID);
    } else {
      await saveUserMovie(user?.id, {
        ...base,
        status: 'watched',
        is_favorite: currentState.isFavorite,
      });
    }
    await fetchLibrary();
  };

  const toggleFavorite = async (movie: Movie | MovieDetails) => {
    const currentState = getMovieState(movie.imdbID);
    const base = ensureMovieData(movie);
    const newFavorite = !currentState.isFavorite;

    const status = currentState.status || 'watchlist';

    await saveUserMovie(user?.id, {
      ...base,
      status,
      is_favorite: newFavorite,
    });
    await fetchLibrary();
  };

  const removeFromLibrary = async (imdbId: string) => {
    await removeUserMovie(user?.id, imdbId);
    await fetchLibrary();
  };

  return (
    <LibraryContext.Provider
      value={{
        libraryMovies,
        loading,
        getMovieState,
        toggleWatchlist,
        toggleWatched,
        toggleFavorite,
        removeFromLibrary,
        refreshLibrary: fetchLibrary,
        authModalOpen,
        setAuthModalOpen,
        pendingActionText,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
};

export const useLibrary = (): LibraryContextType => {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
};
