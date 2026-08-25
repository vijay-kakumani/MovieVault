import { Movie } from '../types';

export interface ReelAiIdentifyResult {
  identified: boolean;
  movieTitle?: string;
  confidenceScore?: number;
  matchedMovie?: Movie;
  message?: string;
}

/**
 * Service placeholder for future AI Reel / Screenshot Identification module.
 * Flow:
 * Upload screenshot / video frame -> AI service identifies film -> search TMDB -> show movie -> save.
 */
export async function identifyMovieFromReel(_file: File): Promise<ReelAiIdentifyResult> {
  // Modular extension point: Connect to Gemini Vision / Reel Identification API here
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        identified: false,
        message: 'Reel AI Identification module will be active when AI API keys are configured.',
      });
    }, 1000);
  });
}
