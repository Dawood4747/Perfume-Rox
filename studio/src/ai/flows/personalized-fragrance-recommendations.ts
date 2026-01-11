'use server';
/**
 * @fileOverview Provides personalized fragrance recommendations based on user preferences.
 *
 * - getPersonalizedFragranceRecommendations - A function that takes user preferences as input and returns fragrance recommendations.
 * - PersonalizedFragranceRecommendationsInput - The input type for the getPersonalizedFragranceRecommendations function.
 * - PersonalizedFragranceRecommendationsOutput - The return type for the getPersonalizedFragranceRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFragranceRecommendationsInputSchema = z.object({
  preferences: z
    .string()
    .describe(
      'A detailed description of the users fragrance preferences, including preferred scent profiles (e.g. floral, woody, citrus), intensity, and any specific notes they enjoy.'
    ),
});
export type PersonalizedFragranceRecommendationsInput = z.infer<
  typeof PersonalizedFragranceRecommendationsInputSchema
>;

const PersonalizedFragranceRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A list of personalized fragrance recommendations based on the user preferences.'
    ),
});
export type PersonalizedFragranceRecommendationsOutput = z.infer<
  typeof PersonalizedFragranceRecommendationsOutputSchema
>;

export async function getPersonalizedFragranceRecommendations(
  input: PersonalizedFragranceRecommendationsInput
): Promise<PersonalizedFragranceRecommendationsOutput> {
  return personalizedFragranceRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFragranceRecommendationsPrompt',
  input: {schema: PersonalizedFragranceRecommendationsInputSchema},
  output: {schema: PersonalizedFragranceRecommendationsOutputSchema},
  prompt: `You are an AI fragrance expert. Based on the user's preferences, provide a list of personalized fragrance recommendations.

User Preferences: {{{preferences}}}

Fragrance Recommendations:`, // Ensure this prompt is well-crafted for recommendation quality
});

const personalizedFragranceRecommendationsFlow = ai.defineFlow({
  name: 'personalizedFragranceRecommendationsFlow',
  inputSchema: PersonalizedFragranceRecommendationsInputSchema,
  outputSchema: PersonalizedFragranceRecommendationsOutputSchema,
},
async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
