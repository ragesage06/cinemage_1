'use server';

/**
 * @fileOverview This file defines a Genkit flow for recommending movies based on a user's description of a story or theme.
 *
 * - storyThemeSearch -  A function that accepts a story/theme description and returns a list of movie recommendations.
 * - StoryThemeSearchInput - The input type for the storyThemeSearch function, which is a text description of the desired story or theme.
 * - StoryThemeSearchOutput - The output type for the storyThemeSearch function, which is a list of movie titles.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StoryThemeSearchInputSchema = z.object({
  description: z.string().describe('A description of the story or theme the user is interested in.'),
});
export type StoryThemeSearchInput = z.infer<typeof StoryThemeSearchInputSchema>;

const StoryThemeSearchOutputSchema = z.object({
  movieTitles: z.array(z.string()).describe('A list of movie titles that match the story or theme description.'),
});
export type StoryThemeSearchOutput = z.infer<typeof StoryThemeSearchOutputSchema>;

export async function storyThemeSearch(input: StoryThemeSearchInput): Promise<StoryThemeSearchOutput> {
  return storyThemeSearchFlow(input);
}

const storyThemeSearchFlow = ai.defineFlow(
  {
    name: 'storyThemeSearchFlow',
    inputSchema: StoryThemeSearchInputSchema,
    outputSchema: StoryThemeSearchOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      prompt: `You are a movie expert. A user will describe a story or theme they are interested in.  You will respond with a list of movie titles that match the description. Only include the movie titles in your response.\n\nDescription: ${input.description}`,
      output: {
        schema: StoryThemeSearchOutputSchema,
      },
    });
    return output!;
  }
);
