'use client';

import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons/logo';
import { useToast } from '@/hooks/use-toast';
import { registerAction, type RegisterState } from '@/app/auth-actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, Loader2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending} suppressHydrationWarning>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Register
    </Button>
  );
}

function RegisterComponent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  const role = searchParams.get('role') || 'student';
  const isStudent = role === 'student';

  const title = isStudent ? 'Student Registration' : 'HR Registration';
  const description = 'Create your account to get started.';

  const initialState: RegisterState = {};
  const [state, formAction] = useActionState(registerAction, initialState);

  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Registration Successful!',
        description: 'Redirecting you to the login page.',
      });
      const timer = setTimeout(() => {
        router.push(`/login?role=${role}`);
      }, 1500);
      return () => clearTimeout(timer);
    } else if (state?.message && state.success === false) {
       toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: state.message,
      });
    }
  }, [state, toast, router, role]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">TrustLink</span>
          </Link>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent>
            {isStudent ? (
              <div className="text-center text-muted-foreground p-4">Student registration is not yet implemented.</div>
            ) : (
              <form action={formAction} className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" type="text" placeholder="John Doe" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email ID</Label>
                    <Input id="email" name="email" type="email" placeholder="hr@yourcompany.com" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="+91 xxxxx xxxxx" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" name="password" type="password" required />
                  </div>

                  {state?.errors && (
                    <Alert variant="destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle>Please fix the errors below</AlertTitle>
                      <AlertDescription>
                        <ul className="list-disc pl-5 mt-2 text-xs">
                          {state.errors.map(error => (
                            <li key={error.path.join('.')}>{error.message}</li>
                          ))}
                        </ul>
                      </AlertDescription>
                    </Alert>
                  )}
                  
                <SubmitButton />
              </form>
            )}
            <div className="mt-4 text-center text-sm">
                <p>
                  Already have an account?{' '}
                  <Link href={`/login?role=${role}`} className="underline text-primary">
                    Login
                  </Link>
                </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default function RegisterPage() {
    return (
        <Suspense fallback={<div className="flex h-screen w-full items-center justify-center">Loading...</div>}>
            <RegisterComponent />
        </Suspense>
    )
}
