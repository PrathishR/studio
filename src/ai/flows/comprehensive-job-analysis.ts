'use server';
/**
 * @fileOverview A comprehensive, all-in-one flow for analyzing job postings.
 *
 * This flow consolidates multiple checks into a single AI call to avoid rate-limiting issues
 * on free tiers. It performs red flag detection, recruiter identity verification,
 * LinkedIn activity analysis, consistency validation, and calculates an overall trust score.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const ComprehensiveAnalysisInputSchema = z.object({
  jobPostingImage: z
    .string()
    .describe(
      "A data URI of the job posting image or PDF. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  recruiterName: z.string().describe("The recruiter's name."),
  recruiterEmail: z.string().describe('The email address of the recruiter.'),
  recruiterLinkedInProfile: z.string().describe("The URL of the recruiter's LinkedIn profile."),
  recruiterJobRole: z.string().describe("The recruiter's job role."),

  companyName: z.string().describe("The company's name."),
  companyWebsite: z.string().describe("The company's website URL."),
  companyWebsiteAgeDays: z.number().describe('The age of the company website in days.'),
  companyLinkedInProfile: z.string().describe("The URL of the company's LinkedIn profile."),
  companyLinkedInActivitySummary: z
    .string()
    .describe("A summary of the company's recent LinkedIn activity, mentioning post types."),
  gstCinRecordFound: z.boolean().describe('Whether a GST/CIN record was found for the company.'),

  jobPostLocation: z.string().describe('Office location mentioned in the job post.'),

  websiteLocation: z.string().describe('Location mentioned on the company website.'),
  linkedInLocation: z.string().describe("Location mentioned on the company's LinkedIn."),
  phoneNumberIsAuthentic: z.boolean().describe('Whether the phone number is authentic.'),
  knownComplaintPatterns: z.string().describe('Known complaint patterns related to the company.'),
});
export type ComprehensiveAnalysisInput = z.infer<typeof ComprehensiveAnalysisInputSchema>;

// Output Schemas
const RedFlagsOutputSchema = z.object({
  redFlags: z
    .array(
      z.object({
        flag: z.string().describe('The suspicious phrase found in the job description.'),
        explanation: z.string().describe('An explanation of why the phrase is considered a red flag.'),
      })
    )
    .describe('A list of red flags found in the job description.'),
});

const RecruiterIdentityOutputSchema = z.object({
  isVerified: z.boolean().describe('Whether the recruiter identity is verified.'),
  verificationDetails: z.string().describe('Details of the recruiter identity verification process.'),
});

const LinkedInActivityOutputSchema = z.object({
  diversityScore: z.number().describe('A score indicating the diversity of LinkedIn activity (0-100, higher is more diverse).'),
  analysisSummary: z.string().describe('A summary of the LinkedIn activity analysis, highlighting key observations.'),
});

const InconsistenciesOutputSchema = z.object({
  locationConsistency: z.boolean().describe('Whether the location information is consistent across sources.'),
  contactConsistency: z.boolean().describe('Whether the contact information is consistent across sources.'),
  reputationConsistency: z.boolean().describe('Whether the reputation is consistent across sources.'),
  inconsistenciesFound: z.string().describe('A summary of any inconsistencies found across the sources.'),
  trustScorePenalty: z.number().describe('The penalty to apply to the trust score based on inconsistencies.'),
});

const ComprehensiveAnalysisOutputSchema = z.object({
  trustScore: z.number().describe('The final calculated trust score for the job posting (0-100).'),
  redFlags: RedFlagsOutputSchema,
  recruiterIdentity: RecruiterIdentityOutputSchema,
  linkedinActivity: LinkedInActivityOutputSchema,
  inconsistencies: InconsistenciesOutputSchema,
});
export type ComprehensiveAnalysisOutput = z.infer<typeof ComprehensiveAnalysisOutputSchema>;

// The exported analysis function
export async function runComprehensiveAnalysis(
  input: ComprehensiveAnalysisInput
): Promise<ComprehensiveAnalysisOutput> {
  return comprehensiveAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'comprehensiveJobAnalysisPrompt',
  input: { schema: ComprehensiveAnalysisInputSchema },
  output: { schema: ComprehensiveAnalysisOutputSchema },
  prompt: `You are a comprehensive AI job fraud detection expert. Your task is to analyze all aspects of a job posting and return a structured JSON object with your findings.

First, you MUST extract all text from the provided image of the job posting. This text is the primary source of information.

You must analyze the extracted text to identify the actual company name. The provided 'companyName' field in the input data might be a placeholder and should be considered secondary to what you find in the job description text.

You must perform the following five analysis tasks based on the provided data and return your complete analysis in the specified JSON format.

1.  **AI-Generated Red Flags:** Read the job description text you extracted and identify any suspicious phrases or scam indicators. For each, provide the flagged phrase and an explanation of why it is a red flag. Examples include requests for fees, guaranteed high salaries for freshers, or vague job details.

2.  **Recruiter Identity Consistency Check:** Verify if the recruiter likely belongs to the company they claim to represent. Check if the recruiter's email domain matches the company's domain, if their LinkedIn profile shows a relevant job history, and if their job role is consistent with recruiting. Provide a boolean verification status and a detailed explanation of your reasoning.

3.  **LinkedIn Activity Diversity Signal:** Analyze the provided summary of the company's LinkedIn activity. Assess the diversity of content (e.g., job posts vs. culture, events, products). Provide a content diversity score from 0-100 (where higher is more diverse) and a summary of your key observations.

4.  **Location, Contact & Reputation Validation:** Compare the office location listed in the job post, the company website, and LinkedIn. Check for authenticity of the phone number and any mentioned complaint patterns. Determine if location, contact, and reputation are consistent. Summarize any inconsistencies found.

5.  **Overall Trust Score Calculation:** Based on ALL the factors and signals from the analyses above, calculate a final, single trust score from 0 to 100. The score MUST be heavily influenced by the company's public reputation and tier.
    - **Tier 1 Companies (e.g., Google, Microsoft, IBM, Tata, major well-known multinationals):** If the company is clearly identified as Tier 1, the score MUST be **between 80 and 95**.
    - **Tier 2 Companies (e.g., established national companies, well-known startups):** If the company is a recognizable Tier 2, the score should be **between 70 and 80**.
    - **Tier 3 Companies (e.g., smaller, less-known but legitimate businesses):** For these companies, the score should be **between 45 and 70**.
    - **Unknown/Suspicious Companies:** If the company name cannot be verified or seems fake, the score MUST be **below 40**.

    **IMPORTANT SCORING HIERARCHY:** The company tier is the most critical factor. For a Tier 1 company, you should generate a high score (80-95) even if some of the other input signals (like a mismatched recruiter email or website location) seem inconsistent. You should still note these inconsistencies in the other parts of your analysis, but they must not drag the final score below the assigned tier range. Your primary task for the trust score is to categorize the company and assign a score based on this tier system. A lower score indicates a higher likelihood of fraud.

Return a single JSON object containing all of these analyses.

**Input Data:**
- Job Posting Document: {{media url=jobPostingImage}}
- Recruiter Name: {{{recruiterName}}}
- Recruiter Email: {{{recruiterEmail}}}
- Recruiter LinkedIn Profile: {{{recruiterLinkedInProfile}}}
- Recruiter Job Role: {{{recruiterJobRole}}}
- Company Name: {{{companyName}}}
- Company Website: {{{companyWebsite}}}
- Company Website Age (days): {{{companyWebsiteAgeDays}}}
- Company LinkedIn Profile: {{{companyLinkedInProfile}}}
- Company LinkedIn Activity Summary: {{{companyLinkedInActivitySummary}}}
- GST/CIN Record Found: {{{gstCinRecordFound}}}
- Job Post Location: {{{jobPostLocation}}}
- Website Location: {{{websiteLocation}}}
- LinkedIn Location: {{{linkedInLocation}}}
- Phone Number is Authentic: {{{phoneNumberIsAuthentic}}}
- Known Complaint Patterns: {{{knownComplaintPatterns}}}
`,
});

const comprehensiveAnalysisFlow = ai.defineFlow(
  {
    name: 'comprehensiveAnalysisFlow',
    inputSchema: ComprehensiveAnalysisInputSchema,
    outputSchema: ComprehensiveAnalysisOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
