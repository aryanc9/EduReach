'use server';

/**
 * @fileOverview Summarizes recorded lectures using AI, focusing on key points for students with limited bandwidth.
 *
 * - lectureSummarization - A function that summarizes a lecture.
 * - LectureSummarizationInput - The input type for the lectureSummarization function.
 * - LectureSummarizationOutput - The return type for the lectureSummarization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LectureSummarizationInputSchema = z.object({
  lectureContent: z
    .string()
    .describe('The content of the recorded lecture to be summarized.'),
});

export type LectureSummarizationInput = z.infer<typeof LectureSummarizationInputSchema>;

const LectureSummarizationOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the lecture, highlighting key points.'),
});

export type LectureSummarizationOutput = z.infer<typeof LectureSummarizationOutputSchema>;

export async function lectureSummarization(
  input: LectureSummarizationInput
): Promise<LectureSummarizationOutput> {
  return lectureSummarizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'lectureSummarizationPrompt',
  input: {schema: LectureSummarizationInputSchema},
  output: {schema: LectureSummarizationOutputSchema},
  prompt: `You are an AI assistant designed to summarize lectures for students with limited bandwidth.
  Please provide a concise summary of the following lecture content, focusing on the key points and main ideas:

  Lecture Content: {{{lectureContent}}}
  `,
});

const lectureSummarizationFlow = ai.defineFlow(
  {
    name: 'lectureSummarizationFlow',
    inputSchema: LectureSummarizationInputSchema,
    outputSchema: LectureSummarizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
