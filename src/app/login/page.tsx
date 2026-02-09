'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons/logo';
import { loginAction, type LoginState } from '@/app/auth-actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, Loader2 } from 'lucide-react';

function LoginSubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending} suppressHydrationWarning>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Login
    </Button>
  );
}


function LoginComponent() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'student';
  const isStudent = role === 'student';

  const title = isStudent ? 'Student Login' : 'HR Login';
  const description = 'Enter your credentials to access your dashboard.';
  const redirectPath = isStudent ? '/verify' : '#'; // HR login is handled by server action

  const initialState: LoginState = {};
  const [state, formAction] = useActionState(loginAction, initialState);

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
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="aadhar">Aadhar Number</Label>
                    <Input id="aadhar" type="text" placeholder="xxxx xxxx xxxx" required suppressHydrationWarning />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+91 xxxxx xxxxx" required suppressHydrationWarning />
                  </div>
                   <Button asChild className="w-full">
                    <Link href={redirectPath}>Login</Link>
                  </Button>
                </div>
              ) : (
                <form action={formAction} className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email ID</Label>
                    <Input id="email" name="email" type="email" placeholder="hr@yourcompany.com" required suppressHydrationWarning />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" name="password" type="password" required suppressHydrationWarning />
                  </div>

                  {state?.message && !state.errors && (
                    <Alert variant="destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle>Login Failed</AlertTitle>
                      <AlertDescription>{state.message}</AlertDescription>
                    </Alert>
                  )}
                  <LoginSubmitButton />
                </form>
              )}
             <div className="mt-4 text-center text-sm">
              {isStudent ? (
                 <Link href="/dashboard" className="underline text-primary">
                    Back to role selection
                 </Link>
              ) : (
                <p>
                  Don&apos;t have an account?{' '}
                  <Link href="/register?role=hr" className="underline text-primary">
                    Register
                  </Link>
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<div className="flex h-screen w-full items-center justify-center">Loading...</div>}>
            <LoginComponent />
        </Suspense>
    )
}
