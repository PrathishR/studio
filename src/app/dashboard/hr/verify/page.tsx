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

              <SubmitButton />
            </form>

            {state.message && (
              <div className="mt-4">
                <Alert variant={state.result?.isVerified ? 'default' : 'destructive'}>
                  <div className="flex items-start gap-3">
                     {state.result?.isVerified ? (
                        <CheckCircle className="h-5 w-5 mt-0.5" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 mt-0.5" />
                      )}
                    <div className="flex-1">
                      <AlertTitle>
                        {state.result?.isVerified ? 'Verification Success' : 'Verification Failed'}
                      </AlertTitle>
                      <AlertDescription>
                          {state.result?.verificationDetails || 'An unexpected error occurred.'}
                      </AlertDescription>
                    </div>
                  </div>

                  {state.result?.isVerified && state.result.mcaData && (
                    <Card className="mt-4 bg-muted/50 border-muted-foreground/50">
                        <CardHeader className="flex flex-row items-center justify-between p-3">
                            <CardTitle className="text-sm font-medium">MCA Registry Data</CardTitle>
                             <span className="font-mono p-1 bg-green-500/10 text-green-700 rounded-md text-xs">{state.result.mcaData.status}</span>
                        </CardHeader>
                        <CardContent className="p-3 pt-0 text-xs space-y-2">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Incorporation Date:</span>
                                <span>{state.result.mcaData.dateOfIncorporation}</span>
                            </div>
                            <div className="flex justify-between items-start gap-4">
                                <span className="text-muted-foreground flex-shrink-0">Registered Address:</span>
                                <span className="text-right">{state.result.mcaData.registeredAddress}</span>
                            </div>
                        </CardContent>
                    </Card>
                  )}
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
