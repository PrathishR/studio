'use client';

import React, { useEffect, useActionState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { Header } from '@/components/app/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Briefcase, Loader2 } from 'lucide-react';
import { postJobAction, type PostJobState } from '@/app/actions';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full" disabled={pending} suppressHydrationWarning>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Posting...
        </>
      ) : (
        'Post Opportunity'
      )}
    </Button>
  );
}

export default function PostJobPage() {
  const { toast } = useToast();
  const router = useRouter();
  const initialState: PostJobState = {};
  const [state, formAction] = useActionState(postJobAction, initialState);
  const formRef = React.useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.result?.success) {
      toast({
        title: 'Job Posted Successfully!',
        description: 'Redirecting you to the job board...',
      });
      formRef.current?.reset();
      const timer = setTimeout(() => {
        router.push('/jobs');
      }, 1500);
      return () => clearTimeout(timer);
    } else if (state.message && !state.result?.success) {
       toast({
        variant: 'destructive',
        title: 'Posting Failed',
        description: state.message,
      });
    }
  }, [state, toast, router]);


  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4 bg-muted/20">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-2">
                <Briefcase className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">Post a New Opportunity</CardTitle>
            <CardDescription>Fill in the details below to post a job or internship offer.</CardDescription>
          </CardHeader>
          <CardContent>
            <form ref={formRef} action={formAction} className="grid gap-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="job-title">Job Title</Label>
                  <Input id="job-title" name="job-title" type="text" placeholder="e.g., Software Engineer Intern" required suppressHydrationWarning />
                </div>
                 <div className="grid gap-2">
                  <Label htmlFor="company-name">Company Name</Label>
                  <Input id="company-name" name="company-name" type="text" placeholder="e.g., Acme Inc." required suppressHydrationWarning />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="grid gap-2">
                    <Label htmlFor="job-type">Job Type</Label>
                    <Select name="job-type" required>
                      <SelectTrigger id="job-type" suppressHydrationWarning>
                        <SelectValue placeholder="Select job type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="internship">Internship</SelectItem>
                        <SelectItem value="full-time">Full-time</SelectItem>
                        <SelectItem value="part-time">Part-time</SelectItem>
                      </SelectContent>
                    </Select>
                 </div>
                 <div className="grid gap-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" name="location" type="text" placeholder="e.g., Mumbai, India or Remote" required suppressHydrationWarning />
                 </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="salary">Salary / Stipend</Label>
                <Input id="salary" name="salary" type="text" placeholder="e.g., ₹50,000/month or Competitive" required suppressHydrationWarning />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="description">Job Description</Label>
                <Textarea id="description" name="description" placeholder="Describe the role, responsibilities, and requirements." required rows={6} suppressHydrationWarning />
              </div>

              <SubmitButton />
            </form>
             <div className="mt-4 text-center text-sm space-x-4">
              <Link href="/dashboard/hr" className="underline text-primary">
                Back to Dashboard
              </Link>
               <Link href="/jobs" className="underline text-primary">
                View Job Board
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
