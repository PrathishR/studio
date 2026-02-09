'use server';
/**
 * @fileOverview Flow for verifying the identity of a recruiter.
 *
 * - verifyRecruiterIdentity - A function that handles the recruiter identity verification process.
 * - VerifyRecruiterIdentityInput - The input type for the verifyRecruiterIdentity function.
 * - VerifyRecruiterIdentityOutput - The return type for the verifyRecruiterIdentity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyRecruiterIdentityInputSchema = z.object({
  recruiterName: z.string().describe("The recruiter's name."),
  companyName: z.string().describe('The name of the company the recruiter claims to represent.'),
  email: z.string().email().describe("The recruiter's email address."),
  linkedInProfile: z.string().url().describe("The recruiter's LinkedIn profile URL."),
  jobRole: z.string().describe("The recruiter's job role at the company."),
});
export type VerifyRecruiterIdentityInput = z.infer<
  typeof VerifyRecruiterIdentityInputSchema
>;

const VerifyRecruiterIdentityOutputSchema = z.object({
  isVerified: z.boolean().describe('Whether the recruiter identity is verified.'),
  verificationDetails: z
    .string()
    .describe('Details of the recruiter identity verification process.'),
});
export type VerifyRecruiterIdentityOutput = z.infer<
  typeof VerifyRecruiterIdentityOutputSchema
>;

export async function verifyRecruiterIdentity(
  input: VerifyRecruiterIdentityInput
): Promise<VerifyRecruiterIdentityOutput> {
  return verifyRecruiterIdentityFlow(input);
}

const verifyRecruiterIdentityPrompt = ai.definePrompt({
  name: 'verifyRecruiterIdentityPrompt',
  input: {schema: VerifyRecruiterIdentityInputSchema},
  output: {schema: VerifyRecruiterIdentityOutputSchema},
  prompt: `You are an expert in verifying recruiter identities.

  Based on the information provided, determine if the recruiter's identity is consistent and if they likely belong to the company they claim to represent.

  Recruiter Name: {{{recruiterName}}}
  Company Name: {{{companyName}}}
  Email: {{{email}}}
  LinkedIn Profile: {{{linkedInProfile}}}
  Job Role: {{{jobRole}}}

  Consider the following:
  - Does the email domain match the company's website domain?
  - Does the LinkedIn profile show a relevant job history at the company?
  - Is the job role consistent with someone involved in recruiting at the company?

  Provide a detailed verificationDetails explaining your reasoning.
  Set isVerified to true if the identity is likely legitimate, and false otherwise.
  Output the response in JSON format.
  `,
});

const verifyRecruiterIdentityFlow = ai.defineFlow(
  {
    name: 'verifyRecruiterIdentityFlow',
    inputSchema: VerifyRecruiterIdentityInputSchema,
    outputSchema: VerifyRecruiterIdentityOutputSchema,
  },
  async input => {
    const {output} = await verifyRecruiterIdentityPrompt(input);
    return output!;
  }
);
