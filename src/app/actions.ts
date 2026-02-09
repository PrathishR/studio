'use server';

import { z } from 'zod';
import { runComprehensiveAnalysis, type ComprehensiveAnalysisOutput } from '@/ai/flows/comprehensive-job-analysis';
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
  analysis?: ComprehensiveAnalysisOutput;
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

    const analysisResult = await runComprehensiveAnalysis({
      // Recruiter info
      recruiterName: exampleData.recruiterName,
      recruiterEmail: exampleData.recruiterEmail,
      recruiterLinkedInProfile: exampleData.recruiterLinkedIn,
      recruiterJobRole: exampleData.recruiterJobRole,
      // Company info
      companyName: exampleData.companyName,
      companyWebsite: exampleData.companyWebsite,
      companyWebsiteAgeDays: 14, // Mock data
      companyLinkedInProfile: exampleData.companyLinkedIn,
      companyLinkedInActivitySummary: 'Company profile only posts job openings. No culture posts, no product updates. All posts in last 7 days only.', // Mock data
      gstCinRecordFound: false, // Mock data
      // Job info
      jobDescription: jobDescription,
      jobPostLocation: exampleData.jobLocation,
      // Validation info
      websiteLocation: 'Delhi', // Mock data for inconsistency
      linkedInLocation: 'Remote - USA', // Mock data for inconsistency
      phoneNumberIsAuthentic: false, // Mock data
      knownComplaintPatterns: 'Multiple complaints found online regarding similar job posts.', // Mock data
    });

    return {
      message: 'Analysis complete.',
      result: {
        analysis: analysisResult,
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
