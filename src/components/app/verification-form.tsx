'use client';

import { useFormStatus } from 'react-dom';
import { verifyJobPosting, type StudentVerificationState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { VerificationResults } from './verification-results';
import React, { useState, useActionState } from 'react';
import { Paperclip, Upload } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Analyzing...' : (
        <>
          <Upload className="mr-2 h-4 w-4" />
          Verify Job Posting
        </>
      )}
    </Button>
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
    <div>
      <Card>
        <CardContent className="p-6">
          <form action={formAction} className="grid gap-6">
            <input type="hidden" name="jobPostingImage" value={imageDataUri} />

            <div className="grid gap-3">
              <Label htmlFor="job-posting-image-upload" className="text-lg font-semibold">
                Upload Job Posting (Image or PDF)
              </Label>
               <p className="text-sm text-muted-foreground -mt-2">
                Upload a screenshot or PDF of the job posting for AI analysis.
              </p>
              <div className="flex items-center gap-4">
                <label
                  htmlFor="job-posting-image-upload"
                  className="cursor-pointer flex-grow"
                >
                  <div className="flex items-center gap-2 border-2 border-dashed rounded-lg p-4 justify-center text-muted-foreground hover:bg-muted/50 hover:border-primary transition-colors">
                     <Paperclip />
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
            
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      <div className="mt-8">
        <VerificationResults state={state} />
      </div>
    </div>
  );
}
