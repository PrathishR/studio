'use client';

import React, { useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { verifyJobPosting, type StudentVerificationState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { TrustScoreGauge } from './trust-score-gauge';
import { ResultCard } from './result-card';
import { AlertTriangle, Briefcase, CheckCircle, Linkedin, Upload, UserCheck, XCircle } from 'lucide-react';


function VerificationFormResults({ state }: { state: StudentVerificationState }) {
  const { pending } = useFormStatus();

  if (pending) {
    return (
      <div className="space-y-8">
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
        <div className="grid md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-5 w-full mb-2" />
                <Skeleton className="h-5 w-5/6" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!state.result && state.message) {
    return (
      <Card className="bg-destructive/10 border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive flex items-center gap-2">
            <AlertTriangle />
            Error
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>{state.message}</p>
          {state.errors && (
            <ul className="list-disc pl-5 mt-2">
              {state.errors.map((error, i) => (
                <li key={i}>{`${error.path.join('.')} - ${error.message}`}</li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    );
  }

  if (!state.result?.analysis) {
    return null; // Initial state before submission
  }
  
  const { analysis } = state.result;
  const { trustScore, redFlags, recruiterIdentity, linkedinActivity, inconsistencies } = analysis;

  const score = trustScore ?? 0;
  const scoreColor = score < 40 ? 'text-destructive' : score < 70 ? 'text-yellow-500' : 'text-green-500';

  return (
    <div className="space-y-8">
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
                    <span>This job posting has a low trust score. Proceed with extreme caution. The "Apply" button would be disabled on a live platform.</span>
                </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <ResultCard icon={AlertTriangle} title="AI-Generated Red Flags" variant="destructive">
          {redFlags?.redFlags && redFlags.redFlags.length > 0 ? (
            <ul className="space-y-3">
              {redFlags.redFlags.map((flag, i) => (
                <li key={i}>
                  <p className="font-semibold text-destructive-foreground/90">&quot;{flag.flag}&quot;</p>
                  <p className="text-sm text-destructive-foreground/70">{flag.explanation}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p>No major red flags detected in the job description.</p>
          )}
        </ResultCard>

        <ResultCard icon={UserCheck} title="Recruiter Identity Check" variant={recruiterIdentity?.isVerified ? 'success' : 'destructive'}>
          <p className="font-semibold">{recruiterIdentity?.isVerified ? 'Identity appears consistent.' : 'Identity mismatch detected.'}</p>
          <p className="text-sm opacity-80">{recruiterIdentity?.verificationDetails}</p>
        </ResultCard>

        <ResultCard icon={Linkedin} title="LinkedIn Activity Signal">
          <p className="font-semibold">{linkedinActivity?.diversityScore}/100 Diversity Score</p>
          <p className="text-sm opacity-80">{linkedinActivity?.analysisSummary}</p>
        </ResultCard>

        <ResultCard icon={Briefcase} title="Consistency & Reputation">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {inconsistencies?.locationConsistency ? <CheckCircle className="h-5 w-5 text-green-500"/> : <XCircle className="h-5 w-5 text-destructive"/>}
              <span>Location Consistency</span>
            </div>
             <div className="flex items-center gap-2">
              {inconsistencies?.contactConsistency ? <CheckCircle className="h-5 w-5 text-green-500"/> : <XCircle className="h-5 w-5 text-destructive"/>}
              <span>Contact Consistency</span>
            </div>
            <div className="flex items-center gap-2">
              {inconsistencies?.reputationConsistency ? <CheckCircle className="h-5 w-5 text-green-500"/> : <XCircle className="h-5 w-5 text-destructive"/>}
              <span>Reputation Check</span>
            </div>
          </div>
          {inconsistencies?.inconsistenciesFound && <p className="mt-4 text-sm opacity-80">{inconsistencies.inconsistenciesFound}</p>}
        </ResultCard>
      </div>

      <Card>
        <CardContent className="p-4 text-center text-muted-foreground italic">
          “We don’t block jobs based on one signal — we correlate multiple trust signals before students ever see them.”
        </CardContent>
      </Card>
    </div>
  );
}


function FormUI({
  state,
  imageDataUri,
  imageName,
  handleImageChange,
}: {
  state: StudentVerificationState;
  imageDataUri: string;
  imageName: string;
  handleImageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const { pending } = useFormStatus();

  return (
    <>
      <Card>
        <CardContent className="p-6">
          <div className="grid gap-6">
            <input type="hidden" name="jobPostingImage" value={imageDataUri} />

            <div className="grid gap-3">
              <Label htmlFor="job-posting-image-upload" className="text-lg font-semibold">
                Upload Job Posting (Image or PDF)
              </Label>
              <p className="text-sm text-muted-foreground -mt-2">
                Upload a screenshot or PDF of the job posting for AI analysis.
              </p>
              <div className="flex items-center gap-4">
                <label htmlFor="job-posting-image-upload" className="cursor-pointer flex-grow">
                  <div className="flex items-center gap-2 border-2 border-dashed rounded-lg p-4 justify-center text-muted-foreground hover:bg-muted/50 hover:border-primary transition-colors">
                    <Upload />
                    <span>{imageName || 'Click to choose a file'}</span>
                  </div>
                </label>
              </div>

              <Input
                id="job-posting-image-upload"
                name="job_posting_image_file"
                type="file"
                accept="image/*,application/pdf"
                onChange={handleImageChange}
                className="sr-only"
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={pending}>
              {pending ? 'Analyzing...' : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Verify Job Posting
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8">
        <VerificationFormResults state={state} />
      </div>
    </>
  );
}

export function VerificationForm() {
  const initialState: StudentVerificationState = { result: undefined };
  const [state, formAction] = useActionState(verifyJobPosting, initialState);
  const [imageDataUri, setImageDataUri] = useState('');
  const [imageName, setImageName] = useState('');

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageName(file.name);
      const reader = new FileReader();
      reader.onload = loadEvent => {
        setImageDataUri(loadEvent.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <form action={formAction}>
      <FormUI
        state={state}
        imageDataUri={imageDataUri}
        imageName={imageName}
        handleImageChange={handleImageChange}
      />
    </form>
  );
}
