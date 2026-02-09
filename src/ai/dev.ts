'use server';

import { config } from 'dotenv';
config();

import '@/ai/flows/linkedin-activity-analysis.ts';
import '@/ai/flows/ai-red-flag-detection.ts';
import '@/ai/flows/inconsistency-detection.ts';
import '@/ai/flows/recruiter-identity-verification.ts';
import '@/ai/flows/trust-score-calculation.ts';
import '@/ai/flows/extract-text-from-image.ts';
