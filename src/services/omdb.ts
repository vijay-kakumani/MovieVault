import { Movie, MovieDetails, OmdbSearchResponse } from '../types';

const OMDB_BASE_URL = 'https://www.omdbapi.com/';
const API_KEY = (import.meta.env.VITE_OMDB_API_KEY || '').trim();

export const isOmdbConfigured = Boolean(
  API_KEY &&
  API_KEY.length > 0 &&
  !API_KEY.includes('your_omdb') &&
  !API_KEY.includes('YOUR_KEY')
);

// Curated list of 2025 / 2026 recent movie titles for homepage discovery
export const RECENT_MOVIE_TITLES_2025_2026 = [
  'Superman',
  'Mickey 17',
  'F1',
  'Jurassic World Rebirth',
  'Mission: Impossible - The Final Reckoning',
  'Thunderbolts*',
  'The Fantastic Four: First Steps',
  'Captain America: Brave New World',
  'Sinners',
  'Tron: Ares',
  'Kraven the Hunter',
  'Nosferatu',
  'Sonic the Hedgehog 3',
  'Avatar: Fire and Ash',
  'The Batman Part II',
  'Wicked',
  'Gladiator II',
  'Dune: Part Two',
];

// Resolves poster image or returns clean SVG paper-themed artwork placeholder
export function getImageUrl(posterUrl: string | null | undefined): string {
  if (!posterUrl || posterUrl === 'N/A' || posterUrl.trim() === '') {
    return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450" fill="%23E8E4D9"><rect width="300" height="450" fill="%23E8E4D9" stroke="%23111111" stroke-width="4"/><text x="50%" y="46%" font-family="sans-serif" font-weight="bold" font-size="18" fill="%23111111" text-anchor="middle">MOVIEVAULT</text><text x="50%" y="52%" font-family="sans-serif" font-size="12" fill="%23555555" text-anchor="middle">POSTER UNAVAILABLE</text></svg>`;
  }
  return posterUrl;
}

/**
 * Dynamic OMDb Movie Search
 * Endpoint: https://www.omdbapi.com/?apikey=YOUR_KEY&s=SEARCH_QUERY&page=PAGE
 * Directly queries OMDb API. NO local array filtering fallback!
 */
export async function searchMovies(query: string, page: number = 1, signal?: AbortSignal): Promise<OmdbSearchResponse> {
  const cleanQuery = query.trim();
  if (!cleanQuery) {
    return { Response: 'False', Error: 'Empty search query', Search: [], totalResults: '0', page: 1, totalPages: 0 };
  }

  if (!isOmdbConfigured) {
    return {
      Response: 'False',
      Error: 'VITE_OMDB_API_KEY is not set in .env. Please configure your OMDb API key to query live movies.',
      Search: [],
      totalResults: '0',
      page: 1,
      totalPages: 0,
    };
  }

  try {
    const url = new URL(OMDB_BASE_URL);
    url.searchParams.append('apikey', API_KEY);
    url.searchParams.append('s', cleanQuery);
    url.searchParams.append('page', String(page));
    url.searchParams.append('type', 'movie');

    const response = await fetch(url.toString(), { signal });
    if (!response.ok) {
      return {
        Response: 'False',
        Error: `OMDb API returned HTTP status ${response.status}.`,
        Search: [],
        totalResults: '0',
        page: 1,
        totalPages: 0,
      };
    }

    const data: OmdbSearchResponse = await response.json();

    if (data.Response === 'True' && data.Search) {
      const totalResultsNum = parseInt(data.totalResults || '0', 10);
      const totalPages = Math.ceil(totalResultsNum / 10);
      return {
        ...data,
        page,
        totalPages,
      };
    }

    return {
      Response: 'False',
      Error: data.Error || `No movies found matching "${cleanQuery}".`,
      Search: [],
      totalResults: '0',
      page: 1,
      totalPages: 0,
    };
  } catch (error: any) {
    if (error.name === 'AbortError') {
      throw error;
    }
    console.error('OMDb API search exception:', error);
    return {
      Response: 'False',
      Error: 'Network error connecting to OMDb API.',
      Search: [],
      totalResults: '0',
      page: 1,
      totalPages: 0,
    };
  }
}

/**
 * Fetch Full Movie Details from OMDb by imdbID
 * Endpoint: https://www.omdbapi.com/?apikey=YOUR_KEY&i=imdbID&plot=full
 */
export async function getMovieDetails(imdbID: string): Promise<MovieDetails | null> {
  const cleanId = imdbID.trim();
  if (!cleanId) return null;

  if (!isOmdbConfigured) {
    return null;
  }

  try {
    const url = new URL(OMDB_BASE_URL);
    url.searchParams.append('apikey', API_KEY);
    url.searchParams.append('i', cleanId);
    url.searchParams.append('plot', 'full');

    const response = await fetch(url.toString());
    if (!response.ok) {
      console.warn(`OMDb API returned HTTP ${response.status} for imdbID ${cleanId}`);
      return null;
    }

    const data: MovieDetails = await response.json();
    if (data.Response === 'True') {
      return data;
    }

    return null;
  } catch (error) {
    console.error(`OMDb API fetch error on imdbID ${cleanId}:`, error);
    return null;
  }
}

/**
 * Fetch 2025/2026 Recent Releases dynamically from OMDb
 * Queries OMDb API for recent 2025 and 2026 film titles.
 */
export async function getRecentReleases(): Promise<Movie[]> {
  if (!isOmdbConfigured) {
    return [];
  }

  const results: Movie[] = [];
  const titlesToFetch = RECENT_MOVIE_TITLES_2025_2026;

  const fetchPromises = titlesToFetch.map(title =>
    searchMovies(title, 1).catch(() => null)
  );

  const responses = await Promise.all(fetchPromises);

  responses.forEach((res) => {
    if (res && res.Response === 'True' && res.Search && res.Search.length > 0) {
      // Prioritize 2026 & 2025 release entries first
      const match20252026 = res.Search.find(m => {
        const yr = parseInt(m.Year || '0', 10);
        return yr >= 2025;
      });

      const match = match20252026 || res.Search.find(m => {
        const yr = parseInt(m.Year || '0', 10);
        return yr >= 2024;
      }) || res.Search[0];

      if (match && !results.some(r => r.imdbID === match.imdbID)) {
        results.push(match);
      }
    }
  });

  // Sort strictly by release year (2026 first, then 2025)
  results.sort((a, b) => parseInt(b.Year || '0', 10) - parseInt(a.Year || '0', 10));

  return results;
}
