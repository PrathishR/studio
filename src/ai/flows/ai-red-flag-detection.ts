'use server';

/**
 * @fileOverview AI-powered red flag detection for job descriptions.
 *
 * - detectRedFlags - A function that analyzes job descriptions for suspicious phrases.
 * - DetectRedFlagsInput - The input type for the detectRedFlags function.
 * - DetectRedFlagsOutput - The return type for the detectRedFlags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectRedFlagsInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The job description to analyze for red flags.'),
});
export type DetectRedFlagsInput = z.infer<typeof DetectRedFlagsInputSchema>;

const DetectRedFlagsOutputSchema = z.object({
  redFlags: z.array(
    z.object({
      flag: z.string().describe('The suspicious phrase found in the job description.'),
      explanation:
        z.string().describe('An explanation of why the phrase is considered a red flag.'),
    })
  ).describe('A list of red flags found in the job description.'),
});
export type DetectRedFlagsOutput = z.infer<typeof DetectRedFlagsOutputSchema>;

export async function detectRedFlags(input: DetectRedFlagsInput): Promise<DetectRedFlagsOutput> {
  return detectRedFlagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectRedFlagsPrompt',
  input: {schema: DetectRedFlagsInputSchema},
  output: {schema: DetectRedFlagsOutputSchema},
  prompt: `You are an AI assistant specializing in detecting red flags in job descriptions.

  Analyze the following job description and identify any suspicious phrases that could indicate a scam or misleading opportunity.

  Provide a list of red flags, each with the suspicious phrase and an explanation of why it is considered a red flag.

  Job Description: {{{jobDescription}}}

  Format your output as a JSON object with a "redFlags" array. Each element in the array should have a "flag" and an "explanation" field.
  `,
});

const detectRedFlagsFlow = ai.defineFlow(
  {
    name: 'detectRedFlagsFlow',
    inputSchema: DetectRedFlagsInputSchema,
    outputSchema: DetectRedFlagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
