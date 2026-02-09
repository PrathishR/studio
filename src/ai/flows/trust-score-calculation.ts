'use server';

/**
 * @fileOverview Flow for calculating the trust score of a job posting.
 *
 * - calculateTrustScore - A function that calculates the trust score.
 * - TrustScoreInput - The input type for the calculateTrustScore function.
 * - TrustScoreOutput - The return type for the calculateTrustScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrustScoreInputSchema = z.object({
  recruiterEmail: z.string().describe('The email address of the recruiter.'),
  companyWebsiteAgeDays: z.number().describe('The age of the company website in days.'),
  gstCinRecordFound: z.boolean().describe('Whether a GST/CIN record was found for the company.'),
  recruiterLinkedInProfileAgeDays: z.number().describe('The age of the recruiter\'s LinkedIn profile in days.'),
  jobDescription: z.string().describe('The job description of the job posting.'),
  companyLinkedInActivityDiversity: z.string().describe('Diversity of content on the company\'s LinkedIn page.'),
  officeLocation: z.string().describe('Office location mentioned in the job post.'),
  websiteLocation: z.string().describe('Location mentioned on the company website.'),
  linkedInLocation: z.string().describe('Location mentioned on the company\'s LinkedIn.'),
  phoneNumberAuthenticity: z.boolean().describe('Whether the phone number is authentic.'),
  complaintPatterns: z.string().describe('Complaint patterns related to the company.'),
});
export type TrustScoreInput = z.infer<typeof TrustScoreInputSchema>;

const TrustScoreOutputSchema = z.object({
  trustScore: z.number().describe('The calculated trust score for the job posting (0-100).'),
  redFlags: z.array(z.string()).describe('AI-generated red flags identified in the job description.'),
});
export type TrustScoreOutput = z.infer<typeof TrustScoreOutputSchema>;

export async function calculateTrustScore(input: TrustScoreInput): Promise<TrustScoreOutput> {
  return calculateTrustScoreFlow(input);
}

const redFlagsTool = ai.defineTool({
  name: 'getRedFlags',
  description: 'Identifies and explains potentially risky phrases in the job description.',
  inputSchema: z.object({
    jobDescription: z.string().describe('The job description to analyze.'),
  }),
  outputSchema: z.array(z.string()).describe('Array of red flags identified in the job description.'),
}, async (input) => {
  const { text } = await ai.generate({
    prompt: `Analyze the following job description and identify any potentially risky phrases or scam indicators. Explain why each phrase is suspicious.\n\nJob Description: ${input.jobDescription}`,
  });
  return text?.split('\n') || [];
});

const recruiterIdentityCheckTool = ai.defineTool({
  name: 'checkRecruiterIdentity',
  description: 'Verifies the recruiter\'s identity and checks if they belong to the claimed company.',
  inputSchema: z.object({
    recruiterEmail: z.string().describe('The email address of the recruiter.'),
    companyWebsite: z.string().describe('The URL of the company website.'),
    recruiterLinkedInProfile: z.string().describe('The URL of the recruiter\'s LinkedIn profile.'),
  }),
  outputSchema: z.boolean().describe('True if the recruiter identity is consistent, false otherwise.'),
}, async (input) => {
  // Placeholder implementation - replace with actual verification logic
  return input.recruiterEmail.includes(input.companyWebsite) && input.recruiterLinkedInProfile.includes(input.recruiterEmail);
});

const linkedInActivitySignalTool = ai.defineTool({
  name: 'analyzeLinkedInActivity',
  description: 'Analyzes the diversity of content on the company\'s LinkedIn page to detect potentially fake companies.',
  inputSchema: z.object({
    linkedInPageContent: z.string().describe('Content from the company\'s LinkedIn page, including types of posts (job postings, culture posts, etc.).'),
  }),
  outputSchema: z.number().describe('A score representing the diversity of LinkedIn activity (0-100).'),
}, async (input) => {
  // Placeholder implementation - replace with actual analysis logic
  // This is a very basic example; a real implementation would involve more sophisticated analysis.
  const jobPostings = (input.linkedInPageContent.match(/job posting/gi) || []).length;
  const culturePosts = (input.linkedInPageContent.match(/culture post/gi) || []).length;
  const totalPosts = jobPostings + culturePosts;
  return totalPosts > 0 ? (culturePosts / totalPosts) * 100 : 0;
});

const validationChecksTool = ai.defineTool({
  name: 'validateJobPost',
  description: 'Verifies address consistency, phone number authenticity, and complaint patterns to assess risk.',
  inputSchema: z.object({
    officeLocation: z.string().describe('Office location mentioned in the job post.'),
    websiteLocation: z.string().describe('Location mentioned on the company website.'),
    linkedInLocation: z.string().describe('Location mentioned on the company\'s LinkedIn.'),
    phoneNumberAuthenticity: z.boolean().describe('Whether the phone number is authentic.'),
    complaintPatterns: z.string().describe('Complaint patterns related to the company.'),
  }),
  outputSchema: z.number().describe('A risk score based on validation checks (0-100).'),
}, async (input) => {
  let riskScore = 0;
  if (input.officeLocation !== input.websiteLocation) {
    riskScore += 20;
  }
  if (input.officeLocation !== input.linkedInLocation) {
    riskScore += 20;
  }
  if (!input.phoneNumberAuthenticity) {
    riskScore += 30;
  }
  if (input.complaintPatterns.length > 0) {
    riskScore += 30;
  }
  return Math.min(riskScore, 100);
});

const prompt = ai.definePrompt({
  name: 'trustScorePrompt',
  tools: [redFlagsTool, recruiterIdentityCheckTool, linkedInActivitySignalTool, validationChecksTool],
  input: {schema: TrustScoreInputSchema},
  output: {schema: TrustScoreOutputSchema},
  prompt: `You are an AI assistant helping students identify fraudulent job postings.
  Calculate a trust score (0-100) for a job posting based on the following factors:

  - Recruiter Email: {{{recruiterEmail}}}
  - Company Website Age (days): {{{companyWebsiteAgeDays}}}
  - GST/CIN Record Found: {{{gstCinRecordFound}}}
  - Recruiter LinkedIn Profile Age (days): {{{recruiterLinkedInProfileAgeDays}}}
  - Job Description: {{{jobDescription}}}
  - Company LinkedIn Activity Diversity: {{{companyLinkedInActivityDiversity}}}
  - Office Location: {{{officeLocation}}}
  - Website Location: {{{websiteLocation}}}
  - LinkedIn Location: {{{linkedInLocation}}}
  - Phone Number Authenticity: {{{phoneNumberAuthenticity}}}
  - Complaint Patterns: {{{complaintPatterns}}}

  Use the available tools to gather more information and identify red flags.  Return a detailed trust score and any red flags found in the job posting.  The trust score should be a single number and the red flags should be listed separately.
  Consider all factors when calculating the trust score. A lower score indicates a higher likelihood of fraud.
  Red flags are phrases that suggest scam.
`,
});

const calculateTrustScoreFlow = ai.defineFlow(
  {
    name: 'calculateTrustScoreFlow',
    inputSchema: TrustScoreInputSchema,
    outputSchema: TrustScoreOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
