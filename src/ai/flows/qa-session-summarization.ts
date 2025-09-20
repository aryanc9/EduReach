'use server';

/**
 * @fileOverview Summarizes Q&A sessions by extracting and organizing student questions and lecturer responses.
 *
 * - summarizeQASession - A function that handles the Q&A session summarization process.
 * - SummarizeQASessionInput - The input type for the summarizeQASession function.
 * - SummarizeQASessionOutput - The return type for the summarizeQASession function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeQASessionInputSchema = z.object({
  qaSessionTranscript: z
    .string()
    .describe('The transcript of the Q&A session.'),
});
export type SummarizeQASessionInput = z.infer<typeof SummarizeQASessionInputSchema>;

const SummarizeQASessionOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the Q&A session.'),
});
export type SummarizeQASessionOutput = z.infer<typeof SummarizeQASessionOutputSchema>;

export async function summarizeQASession(
  input: SummarizeQASessionInput
): Promise<SummarizeQASessionOutput> {
  return summarizeQASessionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeQASessionPrompt',
  input: {schema: SummarizeQASessionInputSchema},
  output: {schema: SummarizeQASessionOutputSchema},
  prompt: `You are an expert summarizer, skilled at extracting key information from Q&A sessions.

  Please provide a concise summary of the following Q&A session transcript, focusing on student questions and lecturer responses. Organize the summary to clearly highlight the main topics discussed and the clarifications provided.

  Transcript: {{{qaSessionTranscript}}}`,
});

const summarizeQASessionFlow = ai.defineFlow(
  {
    name: 'summarizeQASessionFlow',
    inputSchema: SummarizeQASessionInputSchema,
    outputSchema: SummarizeQASessionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
