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
  const description = isStudent
    ? 'Enter your credentials to access your dashboard.'
    : 'Enter your credentials to manage job postings.';
  const redirectPath = isStudent ? '/verify' : '/dashboard/hr';

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0c1222] to-background">
      <header className="sticky top-0 z-50 w-full bg-background/30 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-white">TrustLink</span>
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
              <div className="grid gap-2">
                <Label htmlFor="aadhar">Aadhar Number</Label>
                <Input id="aadhar" type="text" placeholder="xxxx xxxx xxxx" required defaultValue={isStudent ? "1234 5678 9012" : "2109 8765 4321"} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+91 xxxxx xxxxx" required defaultValue={isStudent ? "+91 98765 43210" : "+91 87654 32109"} />
              </div>
              <Button asChild className="w-full">
                <Link href={redirectPath}>Login</Link>
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              {isStudent ? "Don't have an account? " : "Need access? "}
              <Link href="#" className="underline">
                {isStudent ? 'Sign up' : 'Contact us'}
              </Link>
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
