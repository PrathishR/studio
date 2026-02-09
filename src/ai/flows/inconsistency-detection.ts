// src/ai/flows/inconsistency-detection.ts
'use server';

/**
 * @fileOverview A flow to detect inconsistencies in job postings across different sources.
 *
 * - detectInconsistencies - A function that handles the inconsistency detection process.
 * - InconsistencyDetectionInput - The input type for the detectInconsistencies function.
 * - InconsistencyDetectionOutput - The return type for the detectInconsistencies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InconsistencyDetectionInputSchema = z.object({
  jobPostDescription: z.string().describe('The job post description to analyze.'),
  companyWebsite: z.string().describe('The URL of the company website.'),
  linkedInProfile: z.string().describe('The URL of the company LinkedIn profile.'),
  jobPostLocation: z.string().describe('The location listed in the job posting.'),
  contactNumber: z.string().describe('The contact number provided in the job posting.'),
});

export type InconsistencyDetectionInput = z.infer<typeof InconsistencyDetectionInputSchema>;

const InconsistencyDetectionOutputSchema = z.object({
  locationConsistency: z
    .boolean() 
    .describe('Whether the location information is consistent across sources.'),
  contactConsistency: z
    .boolean() 
    .describe('Whether the contact information is consistent across sources.'),
  reputationConsistency: z
    .boolean()
    .describe('Whether the reputation is consistent across sources.'),
  inconsistenciesFound: z
    .string()
    .describe('A summary of any inconsistencies found across the sources.'),
  trustScorePenalty: z.number().describe('The penalty to apply to the trust score based on inconsistencies.'),
});

export type InconsistencyDetectionOutput = z.infer<typeof InconsistencyDetectionOutputSchema>;

export async function detectInconsistencies(
  input: InconsistencyDetectionInput
): Promise<InconsistencyDetectionOutput> {
  return detectInconsistenciesFlow(input);
}

const detectInconsistenciesPrompt = ai.definePrompt({
  name: 'detectInconsistenciesPrompt',
  input: {schema: InconsistencyDetectionInputSchema},
  output: {schema: InconsistencyDetectionOutputSchema},
  prompt: `You are an expert in detecting inconsistencies in job postings.

  Analyze the following job posting information, company website, and LinkedIn profile to identify any inconsistencies in location, contact information, and reputation.

  Job Post Description: {{{jobPostDescription}}}
  Company Website: {{{companyWebsite}}}
  LinkedIn Profile: {{{linkedInProfile}}}
  Job Post Location: {{{jobPostLocation}}}
  Contact Number: {{{contactNumber}}}

  Determine if the location and contact information are consistent across all sources.  Also, determine whether there are any signals of poor reputation such as negative reviews.

  Summarize any inconsistencies found and assess the overall risk level.
  Also, assign an appropriate trust score penalty (0-100) based on the severity of the inconsistencies.
  Location Consistency: 
  Contact Consistency:
  Reputation Consistency:
  Inconsistencies Found:
  Trust Score Penalty:
  
  Return the result in JSON format:
  {
    locationConsistency: boolean,
    contactConsistency: boolean,
    reputationConsistency: boolean,
    inconsistenciesFound: string,
    trustScorePenalty: number
  }`,
});

const detectInconsistenciesFlow = ai.defineFlow(
  {
    name: 'detectInconsistenciesFlow',
    inputSchema: InconsistencyDetectionInputSchema,
    outputSchema: InconsistencyDetectionOutputSchema,
  },
  async input => {
    const {output} = await detectInconsistenciesPrompt(input);
    return output!;
  }
);
