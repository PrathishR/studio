'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { addJob } from '@/lib/jobs';
import { addUser, findUserByEmail } from '@/lib/users';

// --- Student Verification Logic ---

export type VerificationSummary = {
    companyLegitimacy: 'Verified' | 'Partially Verified' | 'Unverified';
    recruiterIdentity: 'Verified' | 'Partially Verified' | 'Unverified';
    impersonationRisk: 'Low' | 'Medium' | 'High';
    trustScoreImpact: {
        companyVerification: number;
        emailDomainCheck: number;
        linkedinValidation: number;
        nameConsistency: number;
        behavioralSignals: number;
    };
    totalTrustAdjustment: number;
    redFlags: string[];
    explanation: string;
    finalTrustScore: number;
};


export type StudentVerificationState = {
  message?: string;
  result?: VerificationSummary;
};


export async function verifyJobPosting(
  prevState: StudentVerificationState,
  formData: FormData
): Promise<StudentVerificationState> {
  
    // Simulate network delay for mock analysis
    await new Promise(resolve => setTimeout(resolve, 1500));

    // NOTE: This is a mock analysis. The uploaded file is not processed.
    const mockAnalysisResult: VerificationSummary = {
        companyLegitimacy: 'Partially Verified',
        recruiterIdentity: 'Unverified',
        impersonationRisk: 'High',
        trustScoreImpact: {
            companyVerification: -10,
            emailDomainCheck: -30,
            linkedinValidation: -15,
            nameConsistency: 10,
            behavioralSignals: 0,
        },
        totalTrustAdjustment: -45,
        redFlags: [
            "Recruiter is using a public email provider (e.g., gmail.com).",
            "No LinkedIn profile was provided for verification.",
        ],
        explanation: 'This analysis shows several red flags. The recruiter may be using a public email address and has no verifiable LinkedIn profile. Proceed with caution.',
        finalTrustScore: 35,
    };

    return {
        message: 'Mock analysis complete.',
        result: mockAnalysisResult,
    };
}


// --- HR Verification Logic ---

const hrFormSchema = z.object({
  companyName: z.string().min(3, { message: 'Company name is required.' }),
  companyId: z.string().min(15, { message: 'A valid CIN or GSTIN is required.' }),
});

export type MockMcaData = {
    status: 'Active' | 'Inactive';
    dateOfIncorporation: string;
    registeredAddress: string;
};

export type VerifyCompanyOutput = {
  isVerified: boolean;
  verificationDetails: string;
  mcaData?: MockMcaData;
};

export type HrVerificationState = {
  message?: string;
  errors?: z.ZodIssue[];
  result?: VerifyCompanyOutput;
};

/**
 * Simulates company verification against MCA based on ID format.
 * This function replaces the external AI call.
 */
function verifyCompanyLocally(companyId: string, companyName: string): VerifyCompanyOutput {
    const isCin = companyId.length === 21 && (companyId.startsWith('L') || companyId.startsWith('U'));
    const isGstin = companyId.length === 15;

    if (isCin) {
        // Simulate a successful verification with mock MCA data for any valid CIN format
        return {
            isVerified: true,
            verificationDetails: `Successfully verified ${companyName} via MCA registry.`,
            mcaData: {
                status: 'Active',
                dateOfIncorporation: '2015-04-21',
                registeredAddress: '123 Business Park, Bengaluru, Karnataka, India'
            }
        };
    } else if (isGstin) {
        // Simulate a successful verification for GSTIN, but without MCA data
         return {
            isVerified: true,
            verificationDetails: `Successfully verified ${companyName} via GSTIN registry.`
        };
    } else {
        return {
            isVerified: false,
            verificationDetails: 'The Company ID format is invalid. Please provide a valid 21-digit CIN or 15-digit GSTIN.'
        };
    }
}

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

  const verificationResult = verifyCompanyLocally(companyId, companyName);

  if (verificationResult.isVerified) {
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
}

// --- HR Job Posting Logic ---

const postJobFormSchema = z.object({
  jobTitle: z.string().min(3, { message: 'Job title is required.' }),
  companyName: z.string().min(2, { message: 'Company name is required.' }),
  jobType: z.enum(['internship', 'full-time', 'part-time']),
  location: z.string().min(2, { message: 'Location is required.' }),
  salary: z.string().min(1, { message: 'Salary information is required.' }),
  description: z.string().min(20, { message: 'Description must be at least 20 characters.' }),
});

export type PostJobState = {
  message?: string;
  errors?: z.ZodIssue[];
  result?: { success: boolean };
};

export async function postJobAction(
  prevState: PostJobState,
  formData: FormData
): Promise<PostJobState> {
  const validatedFields = postJobFormSchema.safeParse({
    jobTitle: formData.get('job-title'),
    companyName: formData.get('company-name'),
    jobType: formData.get('job-type'),
    location: formData.get('location'),
    salary: formData.get('salary'),
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
      message: 'Validation failed. Please check your inputs.',
    };
  }

  try {
    addJob({
      title: validatedFields.data.jobTitle,
      companyName: validatedFields.data.companyName,
      type: validatedFields.data.jobType as 'internship' | 'full-time' | 'part-time',
      location: validatedFields.data.location,
      salary: validatedFields.data.salary,
      description: validatedFields.data.description,
    });
    return {
      message: 'Job posted successfully!',
      result: { success: true }
    };
  } catch (e: any) {
    return {
      message: `An error occurred: ${e.message}`,
      result: { success: false }
    }
  }
}
