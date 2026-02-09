'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { addJob } from '@/lib/jobs';
import { addUser, findUserByEmail } from '@/lib/users';

// --- Student Verification Logic ---

const verificationSchema = z.object({
  companyName: z.string().min(1, { message: 'Company Name is required' }),
  companyWebsite: z.string().url({ message: 'Invalid Company Website URL' }).optional().or(z.literal('')),
  cin: z.string().optional(),
  recruiterName: z.string().min(1, { message: 'Recruiter Name is required' }),
  recruiterEmail: z.string().email({ message: 'Invalid Recruiter Email' }),
  linkedinUrl: z.string().url({ message: 'Invalid LinkedIn URL' }).optional().or(z.literal('')),
  jobsPosted24h: z.coerce.number().min(0).default(0),
  duplicateJobs: z.enum(['on', 'off']).transform(val => val === 'on').optional(),
});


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
  errors?: z.ZodIssue[];
  result?: VerificationSummary;
};


/**
 * Evaluates recruiter and company details based on a set of rules.
 * This function simulates a comprehensive verification process.
 */
function runComprehensiveAnalysis(data: z.infer<typeof verificationSchema>): VerificationSummary {
    const scoreImpacts = {
        companyVerification: 0,
        emailDomainCheck: 0,
        linkedinValidation: 0,
        nameConsistency: 0,
        behavioralSignals: 0,
    };
    const redFlags: string[] = [];
    let explanation = '';
    const baseScore = 50; // Starting trust score

    // --- Mock MCA Data based on CIN ---
    const mcaData = {
        cin: data.cin || null,
        companyStatus: 'Not Found' as 'Active' | 'Inactive' | 'Not Found',
    };
    if (data.cin && (data.cin.startsWith('L') || data.cin.startsWith('U')) && data.cin.length === 21) {
        mcaData.companyStatus = 'Active';
    }

    // 1. Company (MCA) Scoring
    if (mcaData.companyStatus === 'Active') {
        scoreImpacts.companyVerification = 25;
        explanation += 'Company found and active in MCA registry. ';
    } else {
        scoreImpacts.companyVerification = -20;
        redFlags.push('Company not found or invalid CIN in MCA registry.');
        explanation += 'Company could not be verified in official records. ';
    }

    // 2 & 3. Email Domain Scoring
    const emailDomain = data.recruiterEmail.split('@')[1];
    const publicDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'];
    if (publicDomains.includes(emailDomain)) {
        scoreImpacts.emailDomainCheck = -30;
        redFlags.push('Recruiter is using a public email provider (e.g., gmail.com).');
        explanation += 'Using a public email is a major red flag for professional communication. ';
    } else {
        if (data.companyWebsite) {
            try {
                const companyDomain = new URL(data.companyWebsite).hostname.replace('www.', '');
                if (emailDomain.toLowerCase() === companyDomain.toLowerCase()) {
                    scoreImpacts.emailDomainCheck = 28;
                    explanation += 'Recruiter email domain perfectly matches the company website. ';
                } else {
                    scoreImpacts.emailDomainCheck = 15;
                    redFlags.push('Recruiter email domain (business) does not match company website domain.');
                    explanation += 'Email domain is a business domain but does not match the company website. ';
                }
            } catch (e) {
                 scoreImpacts.emailDomainCheck = 10;
                 explanation += 'Recruiter is using a custom domain, but website URL was invalid. ';
            }
        } else {
            scoreImpacts.emailDomainCheck = 10;
            explanation += 'Recruiter is using a business email domain. ';
        }
    }

    // 4. LinkedIn Scoring
    const hasLinkedIn = data.linkedinUrl && data.linkedinUrl.includes('linkedin.com');
    if (hasLinkedIn) {
        // Mocking: In a real scenario, we'd scrape and analyze the profile.
        // For this demo, we assume a "good" profile if a URL is provided.
        scoreImpacts.linkedinValidation = 20;
        explanation += 'A valid LinkedIn profile was found, adding credibility. ';
    } else {
        scoreImpacts.linkedinValidation = -15;
        redFlags.push('No LinkedIn profile was provided for verification.');
        explanation += 'Lack of a LinkedIn profile is a significant concern. ';
    }
    
    // 5. Name Consistency Scoring
    // Mocking: We'll assume names are consistent for this demo.
    scoreImpacts.nameConsistency = 10;
    explanation += 'Recruiter name appears consistent across platforms. ';

    // 6. Behavioral Red Flags Scoring
    if (data.jobsPosted24h > 5) {
        scoreImpacts.behavioralSignals -= 10;
        redFlags.push('High volume of jobs posted in the last 24 hours.');
        explanation += 'High posting velocity can be a sign of spam or a hacked account. ';
    }
    if (data.duplicateJobs) {
        scoreImpacts.behavioralSignals -= 15;
        redFlags.push('Duplicate job descriptions were detected.');
        explanation += 'Posting duplicate jobs is a common scam tactic to maximize reach. ';
    }
    
    // Aggregate results
    const totalAdjustment = Object.values(scoreImpacts).reduce((sum, val) => sum + val, 0);
    const finalTrustScore = Math.max(0, Math.min(100, baseScore + totalAdjustment));

    let companyLegitimacy: VerificationSummary['companyLegitimacy'] = 'Unverified';
    if(scoreImpacts.companyVerification > 0) companyLegitimacy = 'Verified';
    else if (data.cin) companyLegitimacy = 'Partially Verified';

    let recruiterIdentity: VerificationSummary['recruiterIdentity'] = 'Unverified';
    if(scoreImpacts.emailDomainCheck > 20 && scoreImpacts.linkedinValidation > 0 && scoreImpacts.nameConsistency > 0) {
        recruiterIdentity = 'Verified';
    } else if (scoreImpacts.emailDomainCheck > 0 || scoreImpacts.linkedinValidation > 0) {
        recruiterIdentity = 'Partially Verified';
    }

    let impersonationRisk: VerificationSummary['impersonationRisk'] = 'Low';
    if (finalTrustScore < 40) {
        impersonationRisk = 'High';
    } else if (finalTrustScore < 60) {
        impersonationRisk = 'Medium';
    }

    if (redFlags.length === 0) {
        redFlags.push("None Detected");
    }

    return {
        companyLegitimacy,
        recruiterIdentity,
        impersonationRisk,
        trustScoreImpact: scoreImpacts,
        totalTrustAdjustment,
        redFlags,
        explanation,
        finalTrustScore,
    };
}


export async function verifyJobPosting(
  prevState: StudentVerificationState,
  formData: FormData
): Promise<StudentVerificationState> {
  const validatedFields = verificationSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
      message: 'Validation failed. Please check your inputs.',
    };
  }
  
  const analysisResult = runComprehensiveAnalysis(validatedFields.data);

  return {
    message: 'Analysis complete.',
    result: analysisResult,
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
