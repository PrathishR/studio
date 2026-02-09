'use client';

import { useFormStatus } from 'react-dom';
import { verifyJobPosting, type VerificationState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { VerificationResults } from './verification-results';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import React, { useState, useEffect, useRef, useActionState } from 'react';
import { Paperclip } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Analyzing...' : 'Verify Job Posting'}
    </Button>
  );
}

export function VerificationForm() {
  const initialState: VerificationState = { result: undefined };
  const [state, formAction] = useActionState(verifyJobPosting, initialState);
  const [imageDataUri, setImageDataUri] = useState('');
  const [imageName, setImageName] = useState('');

  const jobDescriptionRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (state.result?.ocrText && jobDescriptionRef.current) {
      jobDescriptionRef.current.value = state.result.ocrText;
    }
  }, [state.result?.ocrText]);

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

            <div className="grid gap-2">
              <Label htmlFor="job-posting-image-upload" className="text-lg font-semibold">
                Upload Job Posting Image (Optional)
              </Label>
              <div className="flex items-center gap-4">
                <label
                  htmlFor="job-posting-image-upload"
                  className="cursor-pointer flex items-center gap-2"
                >
                  <Button variant="outline" asChild>
                    <div>
                      <Paperclip />
                      Choose File
                    </div>
                  </Button>
                </label>
                {imageName && <p className="text-sm text-muted-foreground">{imageName}</p>}
              </div>

              <Input
                id="job-posting-image-upload"
                name="job_posting_image_file"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="sr-only"
              />
              <p className="text-sm text-muted-foreground">
                If an image is uploaded, its text will be used for analysis.
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="jobDescription" className="text-lg font-semibold">
                Job Description
              </Label>
              <Textarea
                ref={jobDescriptionRef}
                id="jobDescription"
                name="jobDescription"
                placeholder="Paste the full job description here, or upload an image above."
                className="min-h-[150px]"
                defaultValue={
                  state.result?.ocrText ||
                  'Data Analyst Intern. Pay a small onboarding fee to receive your offer letter. Guaranteed high salary for freshers.'
                }
              />
            </div>

            <Accordion type="single" collapsible className="w-full" defaultValue="company-details">
              <AccordionItem value="company-details">
                <AccordionTrigger className="text-lg font-semibold">Company Details</AccordionTrigger>
                <AccordionContent className="grid gap-4 pt-4">
                  <div className="grid gap-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      name="companyName"
                      placeholder="e.g., Acme Inc."
                      defaultValue="Info-sys"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="companyWebsite">Company Website URL</Label>
                    <Input
                      id="companyWebsite"
                      name="companyWebsite"
                      placeholder="https://example.com"
                      defaultValue="https://infosys.example.com"
                      type="url"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="companyLinkedIn">Company LinkedIn URL</Label>
                    <Input
                      id="companyLinkedIn"
                      name="companyLinkedIn"
                      placeholder="https://linkedin.com/company/example"
                      defaultValue="https://linkedin.com/company/infosys-example"
                      type="url"
                      required
                    />
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="recruiter-details">
                <AccordionTrigger className="text-lg font-semibold">Recruiter Details</AccordionTrigger>
                <AccordionContent className="grid gap-4 pt-4">
                  <div className="grid gap-2">
                    <Label htmlFor="recruiterName">Recruiter Name</Label>
                    <Input
                      id="recruiterName"
                      name="recruiterName"
                      placeholder="e.g., Jane Smith"
                      defaultValue="John Doe"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="recruiterEmail">Recruiter Email</Label>
                    <Input
                      id="recruiterEmail"
                      name="recruiterEmail"
                      placeholder="jane.smith@example.com"
                      defaultValue="infosys.hr@gmail.com"
                      type="email"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="recruiterLinkedIn">Recruiter LinkedIn URL</Label>
                    <Input
                      id="recruiterLinkedIn"
                      name="recruiterLinkedIn"
                      placeholder="https://linkedin.com/in/janesmith"
                      defaultValue="https://linkedin.com/in/johndoe-recruiter"
                      type="url"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="recruiterJobRole">Recruiter Job Role</Label>
                    <Input
                      id="recruiterJobRole"
                      name="recruiterJobRole"
                      placeholder="e.g., HR Manager"
                      defaultValue="HR Manager at Infosys"
                      required
                    />
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="job-details">
                <AccordionTrigger className="text-lg font-semibold">
                  Additional Job Details
                </AccordionTrigger>
                <AccordionContent className="grid gap-4 pt-4">
                  <div className="grid gap-2">
                    <Label htmlFor="jobLocation">Job Location</Label>
                    <Input
                      id="jobLocation"
                      name="jobLocation"
                      placeholder="e.g., Bangalore"
                      defaultValue="Bangalore"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="contactNumber">Contact Number</Label>
                    <Input
                      id="contactNumber"
                      name="contactNumber"
                      placeholder="+91-1234567890"
                      defaultValue="+91-9876543210"
                      required
                    />
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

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
