// This file implements the AI course suggestion flow.

'use server';

/**
 * @fileOverview An AI agent that suggests relevant courses to learners.
 *
 * - suggestCourses - A function that suggests courses based on user interests and current course views.
 * - SuggestCoursesInput - The input type for the suggestCourses function.
 * - SuggestCoursesOutput - The return type for the suggestCourses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCoursesInputSchema = z.object({
  userInterests: z
    .string()
    .describe('A description of the user\u0027s interests.'),
  currentCourseDescription: z
    .string()
    .describe('A description of the course currently being viewed.'),
});
export type SuggestCoursesInput = z.infer<typeof SuggestCoursesInputSchema>;

const SuggestCoursesOutputSchema = z.object({
  suggestedCourses: z
    .array(z.string())
    .describe('A list of suggested courses relevant to the user.'),
});
export type SuggestCoursesOutput = z.infer<typeof SuggestCoursesOutputSchema>;

export async function suggestCourses(
  input: SuggestCoursesInput
): Promise<SuggestCoursesOutput> {
  return suggestCoursesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCoursesPrompt',
  input: {schema: SuggestCoursesInputSchema},
  output: {schema: SuggestCoursesOutputSchema},
  prompt: `You are an AI course recommendation engine for the Lakou Online learning platform.

  Based on the user's expressed interests and the course they are currently viewing, suggest other relevant courses that they might find interesting.

  User Interests: {{{userInterests}}}
  Current Course Description: {{{currentCourseDescription}}}

  Suggested Courses:`,
});

const suggestCoursesFlow = ai.defineFlow(
  {
    name: 'suggestCoursesFlow',
    inputSchema: SuggestCoursesInputSchema,
    outputSchema: SuggestCoursesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
