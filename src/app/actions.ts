'use server';

import { recommendMoviesByMood } from '@/ai/flows/mood-based-recommendations';
import { storyThemeSearch } from '@/ai/flows/story-theme-search';

export async function getMoodRecommendations(mood: string) {
  try {
    const result = await recommendMoviesByMood({ mood });
    if (!result || !result.movies) {
      throw new Error('AI failed to generate recommendations.');
    }
    return { success: true, data: result.movies };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: errorMessage };
  }
}

export async function getStoryRecommendations(description: string) {
  try {
    const result = await storyThemeSearch({ description });
    if (!result || !result.movieTitles) {
      throw new Error('AI failed to generate recommendations.');
    }
    return { success: true, data: result.movieTitles };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: errorMessage };
  }
}
