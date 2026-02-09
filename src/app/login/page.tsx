'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons/logo';

function LoginComponent() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'student';
  const isStudent = role === 'student';

  const title = isStudent ? 'Student Login' : 'HR Login';
  const description = 'Enter your credentials to access your dashboard.';
  const redirectPath = isStudent ? '/verify' : '/dashboard/hr';
  const buttonText = 'Login';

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
            <div className="grid gap-4">
              {isStudent ? (
                <>
                  <div className="grid gap-2">
                    <Label htmlFor="aadhar">Aadhar Number</Label>
                    <Input id="aadhar" type="text" placeholder="xxxx xxxx xxxx" required suppressHydrationWarning />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+91 xxxxx xxxxx" required suppressHydrationWarning />
                  </div>
                </>
              ) : (
                <>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email ID</Label>
                    <Input id="email" type="email" placeholder="hr@yourcompany.com" required suppressHydrationWarning />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" required suppressHydrationWarning />
                  </div>
                </>
              )}
              <Button asChild className="w-full">
                <Link href={redirectPath}>{buttonText}</Link>
              </Button>
            </div>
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
