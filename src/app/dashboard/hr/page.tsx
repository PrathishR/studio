import { Header } from '@/components/app/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function HrDashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 flex items-center justify-center">
          <Card className="w-full max-w-2xl text-center">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-primary">Welcome, HR Professional!</CardTitle>
              <CardDescription className="text-lg text-muted-foreground pt-2">
                To post jobs and access the full suite of tools, please verify your company's identity.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6 pt-6">
                <div className="p-6 bg-primary/10 rounded-full">
                    <ShieldCheck className="h-24 w-24 text-primary" strokeWidth={1.5} />
                </div>
                <p className="max-w-md text-muted-foreground">
                    Verification helps us maintain a trusted network of employers and ensures the safety of our student community by preventing fraud.
                </p>
                <Button asChild size="lg">
                    <Link href="/dashboard/hr/verify">
                        <ShieldCheck className="mr-2 h-5 w-5" />
                        Start Verification
                    </Link>
                </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
