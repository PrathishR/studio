'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { verifyJobPosting, type StudentVerificationState, type VerificationSummary } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { TrustScoreGauge } from './trust-score-gauge';
import { AlertTriangle, Bot, Building, User, AtSign, Linkedin, History, Copy, CheckCircle, XCircle, BadgeHelp, AlertCircle } from 'lucide-react';
import { Checkbox } from '../ui/checkbox';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Separator } from '../ui/separator';
import { cn } from '@/lib/utils';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full mt-6" size="lg" disabled={pending}>
      {pending ? 'Analyzing...' : (
        <>
          <Bot className="mr-2 h-5 w-5" />
          Analyze Posting
        </>
      )}
    </Button>
  );
}

function TrustScoreImpactItem({ label, value }: { label: string, value: number }) {
  const color = value > 0 ? 'text-green-500' : value < 0 ? 'text-destructive' : 'text-muted-foreground';
  const sign = value > 0 ? '+' : '';

  return (
    <div className="flex justify-between items-center text-sm">
      <p className="text-muted-foreground">{label}</p>
      <p className={cn('font-bold', color)}>{sign}{value}</p>
    </div>
  );
}


function Results({ state }: { state: StudentVerificationState }) {
  const { pending } = useFormStatus();

  if (pending) {
    return (
      <div className="space-y-8 mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Analysis in Progress...</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-8 items-center">
            <Skeleton className="h-48 w-48 rounded-full mx-auto" />
            <div className="md:col-span-2 space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-5/6" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (state.errors) {
    return (
      <Alert variant="destructive" className="mt-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Validation Failed</AlertTitle>
        <AlertDescription>
          Please check the form for errors:
          <ul className="list-disc pl-5 mt-2">
            {state.errors.map(err => <li key={err.path.join('-')}>{err.message}</li>)}
          </ul>
        </AlertDescription>
      </Alert>
    )
  }

  if (!state.result) {
    return null; // Initial state before submission
  }
  
  const { 
    finalTrustScore, 
    trustScoreImpact, 
    totalTrustAdjustment,
    companyLegitimacy,
    recruiterIdentity,
    impersonationRisk,
    redFlags,
    explanation,
  } = state.result;

  const score = finalTrustScore;
  const scoreColor = score < 40 ? 'text-destructive' : score < 70 ? 'text-yellow-500' : 'text-green-500';

  return (
    <div className="space-y-8 mt-8">
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle className="text-2xl">Trust Score Analysis</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-8 items-center">
          <TrustScoreGauge value={score} />
          <div className="md:col-span-2 space-y-2">
            <p className={`text-5xl font-bold ${scoreColor}`}>{score}/100</p>
            <p className="text-lg text-muted-foreground">
              This score reflects the likelihood of this job posting being legitimate based on our AI analysis.
            </p>
            {score < 50 && (
                <div className="p-3 rounded-md bg-destructive/10 text-destructive font-medium flex gap-2 items-start">
                    <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span>This job posting has a low trust score. Proceed with extreme caution.</span>
                </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BadgeHelp /> Verification Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Company Legitimacy:</span>
                    <span className="font-semibold">{companyLegitimacy}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Recruiter Identity:</span>
                    <span className="font-semibold">{recruiterIdentity}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Impersonation Risk:</span>
                     <span className={cn('font-semibold', {
                        'text-destructive': impersonationRisk === 'High',
                        'text-yellow-500': impersonationRisk === 'Medium',
                        'text-green-500': impersonationRisk === 'Low',
                     })}>{impersonationRisk}</span>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bot /> Trust Score Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <TrustScoreImpactItem label="Company Verification" value={trustScoreImpact.companyVerification} />
                <TrustScoreImpactItem label="Email Domain Check" value={trustScoreImpact.emailDomainCheck} />
                <TrustScoreImpactItem label="LinkedIn Validation" value={trustScoreImpact.linkedinValidation} />
                <TrustScoreImpactItem label="Name Consistency" value={trustScoreImpact.nameConsistency} />
                <TrustScoreImpactItem label="Behavioral Signals" value={trustScoreImpact.behavioralSignals} />
                <Separator className="my-2" />
                 <div className="flex justify-between items-center text-sm font-bold">
                    <p>Total Adjustment</p>
                    <p className={cn(totalTrustAdjustment > 0 ? 'text-green-500' : 'text-destructive')}>
                        {totalTrustAdjustment > 0 ? '+' : ''}{totalTrustAdjustment}
                    </p>
                </div>
            </CardContent>
        </Card>

        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive"><AlertTriangle /> Red Flags Detected</CardTitle>
            </CardHeader>
            <CardContent>
                {redFlags[0] === "None Detected" ? (
                    <p className="text-muted-foreground">No major red flags detected.</p>
                ) : (
                    <ul className="space-y-2 list-disc pl-5">
                        {redFlags.map((flag, i) => <li key={i}>{flag}</li>)}
                    </ul>
                )}
            </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Explanation</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground italic">{explanation}</p>
            </CardContent>
        </Card>

      </div>
    </div>
  );
}


export function VerificationForm() {
  const initialState: StudentVerificationState = {};
  const [state, formAction] = useActionState(verifyJobPosting, initialState);

  return (
    <form action={formAction}>
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Building className="text-primary"/> Company Details</CardTitle>
            <CardDescription>Enter information about the company that posted the job.</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            <div className="grid gap-2">
              <Label htmlFor="companyName">Claimed Company Name</Label>
              <Input id="companyName" name="companyName" placeholder="e.g., Innovate Solutions" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="companyWebsite">Company Website</Label>
              <Input id="companyWebsite" name="companyWebsite" placeholder="https://innovate-sol.com" type="url" />
            </div>
            <div className="md:col-span-2 grid gap-2">
              <Label htmlFor="cin">Company ID (CIN)</Label>
              <Input id="cin" name="cin" placeholder="e.g., U72200KA2010PTC052869 (21 characters)" />
              <p className="text-xs text-muted-foreground">
                Corporate Identification Number from Ministry of Corporate Affairs (MCA).
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><User className="text-primary"/> Recruiter Details</CardTitle>
            <CardDescription>Enter information about the person who posted the job.</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            <div className="grid gap-2">
              <Label htmlFor="recruiterName">Recruiter Name</Label>
              <Input id="recruiterName" name="recruiterName" placeholder="e.g., Jane Doe" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="recruiterEmail">Recruiter Email</Label>
              <Input id="recruiterEmail" name="recruiterEmail" placeholder="jane.doe@innovate-sol.com" type="email" required />
            </div>
            <div className="md:col-span-2 grid gap-2">
              <Label htmlFor="linkedinUrl">LinkedIn Profile URL</Label>
              <Input id="linkedinUrl" name="linkedinUrl" placeholder="https://linkedin.com/in/janedoe" type="url" />
            </div>
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><History className="text-primary"/> Behavioral Notes</CardTitle>
            <CardDescription>Provide any other suspicious patterns you noticed.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="grid gap-2">
              <Label htmlFor="jobsPosted24h">Jobs posted by recruiter in last 24 hours</Label>
              <Input id="jobsPosted24h" name="jobsPosted24h" type="number" defaultValue="1" min="0" />
            </div>
             <div className="flex items-center space-x-2">
                <Checkbox id="duplicateJobs" name="duplicateJobs" />
                <Label htmlFor="duplicateJobs" className="font-normal">
                    Duplicate job descriptions detected across postings.
                </Label>
            </div>
          </CardContent>
        </Card>
      </div>

      <SubmitButton />
      
      <Results state={state} />

    </form>
  );
}
