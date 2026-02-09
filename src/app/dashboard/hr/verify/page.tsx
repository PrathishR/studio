'use client';

import Link from 'next/link';
import { useActionState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { Header } from '@/components/app/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { verifyHrCompanyAction, type HrVerificationState } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full" disabled={pending} suppressHydrationWarning>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Verifying...
        </>
      ) : (
        'Submit for Verification'
      )}
    </Button>
  );
}

export default function VerifyHrAccountPage() {
  const initialState: HrVerificationState = {};
  const [state, formAction] = useActionState(verifyHrCompanyAction, initialState);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (state.result?.isVerified) {
      toast({
        title: 'Verification Successful!',
        description: 'Redirecting you to the job posting page...',
        variant: 'default',
      });
      // Redirect after a short delay to allow the user to see the message
      const timer = setTimeout(() => {
        router.push('/dashboard/hr/post-job');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [state.result, router, toast]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Company Verification</CardTitle>
            <CardDescription>
              Please provide your official company details to get verified.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input id="companyName" name="companyName" type="text" placeholder="Your Company LLC" required suppressHydrationWarning />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="companyId">Company ID (CIN/GSTIN)</Label>
                <Input id="companyId" name="companyId" type="text" placeholder="e.g., L21091KA2019OPC121517" required suppressHydrationWarning />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phoneNumber">Company Phone Number</Label>
                <Input id="phoneNumber" name="phoneNumber" type="tel" placeholder="+91 xxxxx xxxxx" required suppressHydrationWarning />
              </div>

              <SubmitButton />
            </form>

            {state.message && (
              <div className="mt-4">
                <Alert variant={state.result?.isVerified ? 'default' : 'destructive'}>
                  {state.result?.isVerified ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <AlertTriangle className="h-4 w-4" />
                  )}
                  <AlertTitle>
                    {state.result?.isVerified ? 'Verification Success' : 'Verification Failed'}
                  </AlertTitle>
                  <AlertDescription>
                    {state.result?.isVerified
                      ? (state.result.verificationDetails || state.message)
                      : 'The company details are not correct.'}
                    {state.result && !state.result.isVerified && state.result.verificationDetails && (
                      <p className="mt-2 text-xs text-muted-foreground"><strong>Reason:</strong> {state.result.verificationDetails}</p>
                    )}
                  </AlertDescription>
                </Alert>
              </div>
            )}

            <div className="mt-4 text-center text-sm">
              <Link href="/dashboard/hr" className="underline text-primary">
                Back to Dashboard
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
