export type MovieStatus = 'watchlist' | 'watched';

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
  imdbRating?: string;
}

export interface RatingSource {
  Source: string;
  Value: string;
}

export interface MovieDetails {
  imdbID: string;
  Title: string;
  Year: string;
  Rated?: string;
  Released?: string;
  Runtime?: string;
  Genre?: string;
  Director?: string;
  Writer?: string;
  Actors?: string;
  Plot?: string;
  Language?: string;
  Country?: string;
  Awards?: string;
  Poster: string;
  Ratings?: RatingSource[];
  Metascore?: string;
  imdbRating?: string;
  imdbVotes?: string;
  Type?: string;
  Response?: string;
  Error?: string;
}

export interface OmdbSearchResponse {
  Search?: Movie[];
  totalResults?: string;
  Response: string;
  Error?: string;
  page?: number;
  totalPages?: number;
}

export interface UserMovie {
  id?: string;
  user_id?: string;
  imdb_id: string;
  movie_title: string;
  poster_url: string | null;
  release_date: string;
  rating: number;
  status: MovieStatus;
  is_favorite: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface SearchHistoryItem {
  id: string;
  user_id?: string;
  query: string;
  created_at: string;
}

export type LibraryFilterTab = 'all' | 'watchlist' | 'watched' | 'favorites';
