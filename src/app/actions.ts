'use server';

import { z } from 'zod';
import { addJob } from '@/lib/jobs';

// --- Student Verification Logic ---

const studentFormSchema = z.object({
  jobPostingImage: z.string().min(1, { message: 'Please upload a job posting file (image or PDF).' }),
});

// Define the output types locally now that the AI flows are removed.
type RedFlagsOutput = {
  redFlags: { flag: string; explanation: string }[];
};

type RecruiterIdentityOutput = {
  isVerified: boolean;
  verificationDetails: string;
};

type LinkedInActivityOutput = {
  diversityScore: number;
  analysisSummary: string;
};

type InconsistenciesOutput = {
  locationConsistency: boolean;
  contactConsistency: boolean;
  reputationConsistency: boolean;
  inconsistenciesFound: string;
  trustScorePenalty: number;
};

export type ComprehensiveAnalysisOutput = {
  trustScore: number;
  redFlags: RedFlagsOutput;
  recruiterIdentity: RecruiterIdentityOutput;
  linkedinActivity: LinkedInActivityOutput;
  inconsistencies: InconsistenciesOutput;
};

export type StudentVerificationResult = {
  analysis?: ComprehensiveAnalysisOutput;
};

export type StudentVerificationState = {
  message?: string;
  errors?: z.ZodIssue[];
  result?: StudentVerificationResult;
};

/**
 * Generates a random number within a specified range.
 */
function getRandomScore(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generates a mock analysis result based on a randomly selected company tier.
 * This function replaces the external AI call.
 */
function generateMockAnalysis(): ComprehensiveAnalysisOutput {
  const tiers = [
    { name: 'Tier 1', scoreMin: 80, scoreMax: 95, company: 'MegaCorp Inc.', recruiterEmailDomain: 'megacorp.com' },
    { name: 'Tier 2', scoreMin: 70, scoreMax: 80, company: 'Innovate Solutions', recruiterEmailDomain: 'innovate-sol.com' },
    { name: 'Tier 3', scoreMin: 45, scoreMax: 70, company: 'Local Biz Services', recruiterEmailDomain: 'localbiz.net' },
    { name: 'Unknown', scoreMin: 10, scoreMax: 40, company: 'Suspicious Co', recruiterEmailDomain: 'gmail.com' },
  ];

  const selectedTier = tiers[Math.floor(Math.random() * tiers.length)];
  const trustScore = getRandomScore(selectedTier.scoreMin, selectedTier.scoreMax);
  const isSuspicious = selectedTier.name === 'Unknown';

  return {
    trustScore,
    redFlags: {
      redFlags: isSuspicious
        ? [{ flag: 'Urgent hiring for high pay', explanation: 'Scammers create false urgency to pressure applicants.' }]
        : [],
    },
    recruiterIdentity: {
      isVerified: !isSuspicious,
      verificationDetails: isSuspicious
        ? `Recruiter's email domain (@${selectedTier.recruiterEmailDomain}) does not match the company name.`
        : `Recruiter's email domain (@${selectedTier.recruiterEmailDomain}) matches the company name.`,
    },
    linkedinActivity: {
      diversityScore: getRandomScore(20, 90),
      analysisSummary: 'LinkedIn profile shows a mix of job postings, company culture articles, and product updates.',
    },
    inconsistencies: {
      locationConsistency: !isSuspicious,
      contactConsistency: !isSuspicious,
      reputationConsistency: !isSuspicious,
      inconsistenciesFound: isSuspicious ? 'The location mentioned on LinkedIn (USA) does not match the job post (Bangalore).' : 'No major inconsistencies found.',
      trustScorePenalty: 0,
    },
  };
}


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

  const analysisResult = generateMockAnalysis();

  return {
    message: 'Analysis complete.',
    result: {
      analysis: analysisResult,
    },
  };
}

// --- HR Verification Logic ---

const hrFormSchema = z.object({
  companyName: z.string().min(3, { message: 'Company name is required.' }),
  companyId: z.string().min(15, { message: 'A valid CIN or GSTIN is required.' }),
  phoneNumber: z.string().min(10, { message: 'A valid phone number is required.' }),
});

// Define the output type locally
export type VerifyCompanyOutput = {
  isVerified: boolean;
  verificationDetails: string;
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
    // Basic validation for CIN (21 chars) and GSTIN (15 chars)
    const isCin = companyId.length === 21 && (companyId.startsWith('L') || companyId.startsWith('U'));
    const isGstin = companyId.length === 15;

    if (isCin || isGstin) {
        return {
            isVerified: true,
            verificationDetails: `Successfully verified ${companyName} with the provided ID.`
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
