'use server';

import { z } from 'zod';
import { runComprehensiveAnalysis, type ComprehensiveAnalysisOutput } from '@/ai/flows/comprehensive-job-analysis';
import { extractTextFromImage } from '@/ai/flows/extract-text-from-image';
import { verifyCompany, type VerifyCompanyOutput } from '@/ai/flows/verify-company-flow';

const studentFormSchema = z.object({
  jobPostingImage: z.string().min(1, { message: 'Please upload a job posting file (image or PDF).' }),
});

export type StudentVerificationResult = {
  analysis?: ComprehensiveAnalysisOutput;
  ocrText?: string;
};

export type StudentVerificationState = {
  message?: string;
  errors?: z.ZodIssue[];
  result?: StudentVerificationResult;
};

export async function verifyJobPosting(
  prevState: StudentVerificationState,
  formData: FormData
): Promise<StudentVerificationState> {
  const validatedFields = studentFormSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
      message: 'Validation failed. Please upload a file.',
    };
  }

  const data = validatedFields.data;
  let jobDescription: string | undefined;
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
        message: 'Could not extract text from the uploaded file. Please try a clearer image or PDF.',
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


// HR Verification Action
const hrFormSchema = z.object({
  companyName: z.string().min(3, { message: 'Company name is required.' }),
  companyId: z.string().min(15, { message: 'A valid CIN or GSTIN is required.' }),
  phoneNumber: z.string().min(10, { message: 'A valid phone number is required.' }),
});


export type HrVerificationState = {
  message?: string;
  errors?: z.ZodIssue[];
  result?: VerifyCompanyOutput;
};


export async function verifyHrCompanyAction(
  prevState: HrVerificationState,
  formData: FormData
): Promise<HrVerificationState> {
  const validatedFields = hrFormSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
      message: 'Validation failed. Please check your inputs.',
    };
  }
  
  const { companyName, companyId } = validatedFields.data;

  try {
    const verificationResult = await verifyCompany({
      companyName,
      companyId,
    });
    
    if (verificationResult.isVerified) {
       // In a real app, you would now update the user's document in Firestore.
       // e.g., await updateDoc(doc(db, 'users', userId), { isVerified: true });
      return {
        message: 'Verification successful!',
        result: verificationResult,
      };
    } else {
       return {
        message: 'Verification failed.',
        result: verificationResult,
      };
    }

  } catch (error) {
    console.error('Company verification failed:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
     return {
        message: `An error occurred during verification: ${errorMessage}`,
      };
  }
}
