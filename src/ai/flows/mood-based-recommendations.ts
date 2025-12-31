'use server';
/**
 * @fileOverview A movie recommendation AI agent based on mood.
 *
 * - recommendMoviesByMood - A function that handles the movie recommendation process based on mood.
 * - RecommendMoviesByMoodInput - The input type for the recommendMoviesByMood function.
 * - RecommendMoviesByMoodOutput - The return type for the recommendMoviesByMood function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendMoviesByMoodInputSchema = z.object({
  mood: z.string().describe('The mood of the user (e.g., happy, sad, excited).'),
});
export type RecommendMoviesByMoodInput = z.infer<typeof RecommendMoviesByMoodInputSchema>;

const RecommendMoviesByMoodOutputSchema = z.object({
  movies: z
    .array(
      z.object({
        title: z.string().describe('The title of the movie.'),
        synopsis: z.string().describe('A brief synopsis of the movie.'),
      })
    )
    .describe('A list of movie recommendations based on the specified mood.'),
});
export type RecommendMoviesByMoodOutput = z.infer<typeof RecommendMoviesByMoodOutputSchema>;

export async function recommendMoviesByMood(input: RecommendMoviesByMoodInput): Promise<RecommendMoviesByMoodOutput> {
  return recommendMoviesByMoodFlow(input);
}

const recommendMoviesByMoodFlow = ai.defineFlow(
  {
    name: 'recommendMoviesByMoodFlow',
    inputSchema: RecommendMoviesByMoodInputSchema,
    outputSchema: RecommendMoviesByMoodOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      prompt: `You are a movie expert. Recommend movies based on the user's mood.

  Mood: ${input.mood}

  Respond in JSON format.
  Your response should be a valid JSON array of movies, which include the movie title and a brief synopsis.
  Do not include any explanation, only the JSON.`,
      output: {
        schema: RecommendMoviesByMoodOutputSchema,
      },
    });

    return output!;
  }
);
