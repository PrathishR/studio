// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Analyzes a company's LinkedIn activity to identify potential fake companies.
 *
 * - analyzeLinkedInActivity - Analyzes LinkedIn activity for content diversity.
 * - LinkedInActivityAnalysisInput - The input type for the analyzeLinkedInActivity function.
 * - LinkedInActivityAnalysisOutput - The return type for the analyzeLinkedInActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LinkedInActivityAnalysisInputSchema = z.object({
  linkedInProfileUrl: z
    .string()
    .describe('The URL of the company LinkedIn profile.'),
});
export type LinkedInActivityAnalysisInput = z.infer<
  typeof LinkedInActivityAnalysisInputSchema
>;

const LinkedInActivityAnalysisOutputSchema = z.object({
  diversityScore: z
    .number()
    .describe(
      'A score indicating the diversity of LinkedIn activity (0-100, higher is more diverse).'
    ),
  analysisSummary: z
    .string()
    .describe(
      'A summary of the LinkedIn activity analysis, highlighting key observations.'
    ),
  redFlags: z.array(z.string()).describe('A list of red flags identified.'),
});
export type LinkedInActivityAnalysisOutput = z.infer<
  typeof LinkedInActivityAnalysisOutputSchema
>;

export async function analyzeLinkedInActivity(
  input: LinkedInActivityAnalysisInput
): Promise<LinkedInActivityAnalysisOutput> {
  return analyzeLinkedInActivityFlow(input);
}

const analyzeLinkedInActivityPrompt = ai.definePrompt({
  name: 'analyzeLinkedInActivityPrompt',
  input: {schema: LinkedInActivityAnalysisInputSchema},
  output: {schema: LinkedInActivityAnalysisOutputSchema},
  prompt: `You are an AI specialized in analyzing company LinkedIn profiles to detect potentially fake companies. Evaluate the LinkedIn profile at the following URL: {{{linkedInProfileUrl}}}.

  Assess the diversity of the content posted. Real companies post about culture, events, products, and hiring. Fake companies often post only job ads.

  Based on your analysis, provide:
  1. A diversity score (0-100) indicating the content diversity. Higher scores mean more diverse content.
  2. A summary of your analysis, highlighting key observations about the profile's activity.
  3. A list of red flags that indicate the company might be fake or have limited online presence.

  Example red flags: "Only posts job openings", "No culture posts", "No product updates", "All posts in the last week only".

  Ensure your output strictly adheres to the specified JSON schema.`,
});

const analyzeLinkedInActivityFlow = ai.defineFlow(
  {
    name: 'analyzeLinkedInActivityFlow',
    inputSchema: LinkedInActivityAnalysisInputSchema,
    outputSchema: LinkedInActivityAnalysisOutputSchema,
  },
  async input => {
    const {output} = await analyzeLinkedInActivityPrompt(input);
    return output!;
  }
);
