'use server';

import { z } from 'zod';
import { detectRedFlags } from '@/ai/flows/ai-red-flag-detection';
import { analyzeLinkedInActivity } from '@/ai/flows/linkedin-activity-analysis';
import { verifyRecruiterIdentity } from '@/ai/flows/recruiter-identity-verification';
import { detectInconsistencies } from '@/ai/flows/inconsistency-detection';
import { calculateTrustScore } from '@/ai/flows/trust-score-calculation';
import { extractTextFromImage } from '@/ai/flows/extract-text-from-image';

const formSchema = z
  .object({
    jobPostingImage: z.string().optional(),
    jobDescription: z.string(),
  })
  .refine(data => data.jobDescription || data.jobPostingImage, {
    message: 'Either a job description or an image is required.',
    path: ['jobDescription'],
  });

export type VerificationResult = {
  redFlags?: Awaited<ReturnType<typeof detectRedFlags>>;
  linkedinActivity?: Awaited<ReturnType<typeof analyzeLinkedInActivity>>;
  recruiterIdentity?: Awaited<ReturnType<typeof verifyRecruiterIdentity>>;
  inconsistencies?: Awaited<ReturnType<typeof detectInconsistencies>>;
  trustScore?: Awaited<ReturnType<typeof calculateTrustScore>>;
  ocrText?: string;
};

export type VerificationState = {
  message?: string;
  errors?: z.ZodIssue[];
  result?: VerificationResult;
};

export async function verifyJobPosting(
  prevState: VerificationState,
  formData: FormData
): Promise<VerificationState> {
  const validatedFields = formSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
      message: 'Validation failed. Please check your inputs.',
    };
  }

  const data = validatedFields.data;
  let jobDescription = data.jobDescription;
  let ocrText: string | undefined;

  try {
    if (
      data.jobPostingImage &&
      (data.jobPostingImage.startsWith('data:image') ||
        data.jobPostingImage.startsWith('data:application/pdf'))
    ) {
      const ocrResult = await extractTextFromImage({ imageDataUri: data.jobPostingImage });
      if (ocrResult.text) {
        jobDescription = ocrResult.text;
        ocrText = ocrResult.text;
      }
    }

    if (!jobDescription) {
      return {
        message: 'Could not extract text from image and no job description was provided.',
      };
    }
    
    // Hardcoded data for analysis as per user request to simplify the form
    const exampleData = {
      companyName: 'Info-sys',
      companyWebsite: 'https://infosys.example.com',
      companyLinkedIn: 'https://linkedin.com/company/infosys-example',
      recruiterName: 'John Doe',
      recruiterEmail: 'infosys.hr@gmail.com',
      recruiterLinkedIn: 'https://linkedin.com/in/johndoe-recruiter',
      recruiterJobRole: 'HR Manager at Infosys',
      jobLocation: 'Bangalore',
      contactNumber: '+91-9876543210',
    };

    const [
      redFlagsResult,
      linkedinActivityResult,
      recruiterIdentityResult,
      inconsistenciesResult,
    ] = await Promise.all([
      detectRedFlags({ jobDescription: jobDescription }),
      analyzeLinkedInActivity({ linkedInProfileUrl: exampleData.companyLinkedIn }),
      verifyRecruiterIdentity({
        recruiterName: exampleData.recruiterName,
        companyName: exampleData.companyName,
        email: exampleData.recruiterEmail,
        linkedInProfile: exampleData.recruiterLinkedIn,
        jobRole: exampleData.recruiterJobRole,
      }),
      detectInconsistencies({
        jobPostDescription: jobDescription,
        companyWebsite: exampleData.companyWebsite,
        linkedInProfile: exampleData.companyLinkedIn,
        jobPostLocation: exampleData.jobLocation,
        contactNumber: exampleData.contactNumber,
      }),
    ]);

    const trustScoreResult = await calculateTrustScore({
      recruiterEmail: exampleData.recruiterEmail,
      companyWebsiteAgeDays: 14, // Mock data as in prompt example
      gstCinRecordFound: false, // Mock data
      recruiterLinkedInProfileAgeDays: 30, // Mock data
      jobDescription: jobDescription,
      companyLinkedInActivityDiversity: linkedinActivityResult.analysisSummary,
      officeLocation: exampleData.jobLocation,
      websiteLocation: 'Delhi', // Mock data for inconsistency
      linkedInLocation: 'Remote - USA', // Mock data for inconsistency
      phoneNumberAuthenticity: false, // Mock data
      complaintPatterns: 'Multiple complaints found online regarding similar job posts.', // Mock data
    });

    return {
      message: 'Analysis complete.',
      result: {
        redFlags: redFlagsResult,
        linkedinActivity: linkedinActivityResult,
        recruiterIdentity: recruiterIdentityResult,
        inconsistencies: inconsistenciesResult,
        trustScore: trustScoreResult,
        ocrText: ocrText,
      },
    };
  } catch (error) {
    console.error('AI verification failed:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    // Check for API key error specifically.
    if (errorMessage.includes('API key') || errorMessage.includes('GEMINI_API_KEY')) {
       return {
        message: 'The AI analysis failed because your Google AI API key is missing or invalid. Please create a file named .env.local in your project root, add your key as GEMINI_API_KEY="YOUR_KEY_HERE", and then restart your development server.',
      };
    }
    // Return the specific error for other cases.
    return {
      message: `An error occurred during verification: ${errorMessage}`,
    };
  }
}
