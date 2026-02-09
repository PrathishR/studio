import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Briefcase } from 'lucide-react';
import { Header } from '@/components/app/header';

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold font-headline text-primary">Welcome to TrustLink</h1>
            <p className="mt-4 text-lg text-muted-foreground">Please select your role to continue.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
            <Link href="/login?role=student" className="group">
              <Card className="h-full transition-all duration-300 ease-in-out group-hover:border-primary group-hover:shadow-2xl group-hover:-translate-y-2">
                <CardHeader className="flex flex-col items-center text-center p-8">
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <Briefcase className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold">I&apos;m a Student</CardTitle>
                  <CardDescription className="mt-2 text-base">
                    Verify job postings and search for trusted opportunities.
                  </CardDescription>
                  <div className="mt-6 flex items-center text-primary font-semibold">
                    Go to Student Dashboard
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardHeader>
              </Card>
            </Link>
            <Link href="/login?role=hr" className="group">
              <Card className="h-full transition-all duration-300 ease-in-out group-hover:border-primary group-hover:shadow-2xl group-hover:-translate-y-2">
                <CardHeader className="flex flex-col items-center text-center p-8">
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <Briefcase className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold">I&apos;m an HR Professional</CardTitle>
                  <CardDescription className="mt-2 text-base">
                    Post job openings and find the best talent for your company.
                  </CardDescription>
                  <div className="mt-6 flex items-center text-primary font-semibold">
                    Go to HR Dashboard
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
