import { Header } from '@/components/app/header';
import { VerificationForm } from '@/components/app/verification-form';

export default function VerifyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold font-headline text-primary">Job Verification Tool</h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Enter the details of a job posting below to get an AI-powered trust analysis.
              </p>
            </div>
            <VerificationForm />
          </div>
        </div>
      </main>
    </div>
  );
}
