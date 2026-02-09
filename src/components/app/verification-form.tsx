'use client';

import { useActionState, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { verifyJobPosting, type StudentVerificationState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { TrustScoreGauge } from './trust-score-gauge';
import { Bot, UploadCloud } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full mt-4" size="lg" disabled={pending}>
      {pending ? 'Analyzing...' : (
        <>
          <Bot className="mr-2 h-5 w-5" />
          Verify Job Posting
        </>
      )}
    </Button>
  );
}

function Results({ state }: { state: StudentVerificationState }) {
    const { pending } = useFormStatus();

    if (pending) {
        return (
          <div className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Analysis in Progress...</CardTitle>
                <CardDescription>Our AI is analyzing the job posting.</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center items-center p-8">
                <Skeleton className="h-48 w-48 rounded-full" />
              </CardContent>
            </Card>
          </div>
        );
    }
    
    if (!state.result) {
        return null; // Initial state
    }

    return (
        <div className="mt-8">
          <Card>
            <CardHeader className="text-center">
                <CardTitle>Analysis Complete</CardTitle>
            </CardHeader>
            <CardContent>
                <TrustScoreGauge value={state.result.finalTrustScore} />
                <p className="text-center text-muted-foreground mt-4">{state.result.explanation}</p>
            </CardContent>
          </Card>
        </div>
    );
}

export function VerificationForm() {
  const initialState: StudentVerificationState = {};
  const [state, formAction] = useActionState(verifyJobPosting, initialState);
  const [fileName, setFileName] = useState('');

  return (
    <form action={formAction}>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <UploadCloud className="text-primary"/> 
                    Upload Job Posting (Image or PDF)
                </CardTitle>
                <CardDescription>Upload a screenshot or PDF of the job posting for AI analysis.</CardDescription>
            </CardHeader>
            <CardContent>
                <Label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/80">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground">
                            <span className="font-semibold">Click to choose a file</span>
                        </p>
                    </div>
                     <Input id="file-upload" name="file" type="file" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} />
                </Label>
                {fileName ? 
                    <p className="mt-2 text-sm text-center text-muted-foreground">File selected: {fileName}</p>
                    :
                    <p className="mt-2 text-sm text-center text-muted-foreground">No file chosen</p>
                }
                
                <SubmitButton />
            </CardContent>
        </Card>
      
        <Results state={state} />

    </form>
  );
}
