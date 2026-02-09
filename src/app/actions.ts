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
    companyName: z.string().min(1, 'Company name is required.'),
    companyWebsite: z.string().url('Please enter a valid URL.'),
    companyLinkedIn: z.string().url('Please enter a valid LinkedIn URL.'),
    recruiterName: z.string().min(1, "Recruiter's name is required."),
    recruiterEmail: z.string().email('Please enter a valid email.'),
    recruiterLinkedIn: z.string().url('Please enter a valid LinkedIn URL.'),
    recruiterJobRole: z.string().min(1, "Recruiter's job role is required."),
    jobLocation: z.string().min(1, 'Job location is required.'),
    contactNumber: z.string().min(1, 'Contact number is required.'),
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
    if (data.jobPostingImage && data.jobPostingImage.startsWith('data:image')) {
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

    const [
      redFlagsResult,
      linkedinActivityResult,
      recruiterIdentityResult,
      inconsistenciesResult,
    ] = await Promise.all([
      detectRedFlags({ jobDescription: jobDescription }),
      analyzeLinkedInActivity({ linkedInProfileUrl: data.companyLinkedIn }),
      verifyRecruiterIdentity({
        recruiterName: data.recruiterName,
        companyName: data.companyName,
        email: data.recruiterEmail,
        linkedInProfile: data.recruiterLinkedIn,
        jobRole: data.recruiterJobRole,
      }),
      detectInconsistencies({
        jobPostDescription: jobDescription,
        companyWebsite: data.companyWebsite,
        linkedInProfile: data.companyLinkedIn,
        jobPostLocation: data.jobLocation,
        contactNumber: data.contactNumber,
      }),
    ]);

    const trustScoreResult = await calculateTrustScore({
      recruiterEmail: data.recruiterEmail,
      companyWebsiteAgeDays: 14, // Mock data as in prompt example
      gstCinRecordFound: false, // Mock data
      recruiterLinkedInProfileAgeDays: 30, // Mock data
      jobDescription: jobDescription,
      companyLinkedInActivityDiversity: linkedinActivityResult.analysisSummary,
      officeLocation: data.jobLocation,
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
    return {
      message: 'An error occurred during verification. Please try again.',
    };
  }
}
