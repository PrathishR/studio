'use server';
/**
 * @fileOverview A flow to verify company details against the Ministry of Corporate Affairs (MCA).
 *
 * This flow simulates a check against the MCA database to validate a company's existence and details.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const VerifyCompanyInputSchema = z.object({
  companyName: z.string().describe("The legal name of the company."),
  companyId: z.string().describe("The company's Corporate Identification Number (CIN) or GSTIN."),
});
export type VerifyCompanyInput = z.infer<typeof VerifyCompanyInputSchema>;

// Output Schema
const VerifyCompanyOutputSchema = z.object({
  isVerified: z.boolean().describe('Whether the company was successfully verified against the MCA registry.'),
  verificationDetails: z.string().describe('A summary of the verification result, explaining why it succeeded or failed.'),
});
export type VerifyCompanyOutput = z.infer<typeof VerifyCompanyOutputSchema>;


export async function verifyCompany(input: VerifyCompanyInput): Promise<VerifyCompanyOutput> {
  return verifyCompanyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'verifyCompanyPrompt',
  input: { schema: VerifyCompanyInputSchema },
  output: { schema: VerifyCompanyOutputSchema },
  prompt: `You are a verification API for India's Ministry of Corporate Affairs (MCA). Your task is to determine if the provided company ID is valid for the given company name.

- A valid Corporate Identification Number (CIN) is a 21-digit alphanumeric code. Example: L21091KA2019OPC121517.
- A valid Goods and Services Tax Identification Number (GSTIN) is a 15-digit alphanumeric code. Example: 29AAFCC1234A1Z5.

Rules:
1. If the companyId looks like a valid CIN or GSTIN and the companyName is not a generic placeholder (like 'Test Inc'), return \`isVerified: true\` and a success message.
2. If the companyId is malformed (wrong length, invalid characters) or the companyName is a clear placeholder, return \`isVerified: false\`.
3. Provide a clear explanation for your decision in \`verificationDetails\`.

Company Name: {{{companyName}}}
Company ID: {{{companyId}}}
`,
});

const verifyCompanyFlow = ai.defineFlow(
  {
    name: 'verifyCompanyFlow',
    inputSchema: VerifyCompanyInputSchema,
    outputSchema: VerifyCompanyOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
