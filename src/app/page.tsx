import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Logo } from '@/components/icons/logo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ShieldCheck,
  AlertTriangle,
  Briefcase,
  BrainCircuit,
  SearchCheck,
  UserCheck,
  BarChart,
  FileCheck,
  ArrowRight,
  Shield,
  Linkedin,
  BookUser,
  ScanText,
  GitCompareArrows,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  className,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  className?: string;
}) => (
  <Card
    className={cn(
      'bg-card/50 backdrop-blur-sm border-white/10 transition-all duration-300 hover:border-primary/50 hover:-translate-y-1',
      className
    )}
  >
    <CardHeader className="flex flex-row items-start gap-4">
      <div className="bg-primary/10 p-3 rounded-lg">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <CardTitle className="text-lg font-semibold mt-1">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-landing');
  const problemImage = PlaceHolderImages.find(img => img.id === 'problem');
  const solutionImage = PlaceHolderImages.find(img => img.id === 'solution');

  const MiniFeatureCard = ({
    icon: Icon,
    title,
    description,
  }: {
    icon: React.ElementType;
    title: string;
    description: string;
  }) => (
    <div className="bg-card/50 p-4 rounded-lg border border-white/10 flex items-start gap-4 h-full">
      <Icon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
      <div>
        <h4 className="font-semibold text-white">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0c1222] to-background">
      <header className="sticky top-0 z-50 w-full bg-background/30 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-white">TrustLink</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild className="text-white hover:bg-white/10">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              <Link href="/register">Register</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              Your Career, Secured.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              TrustLink leverages cutting-edge AI to verify every job posting, protecting students from scams and ensuring every opportunity is genuine and safe.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/dashboard">Explore Opportunities</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/verify">Verify a Job Posting</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="bg-card/20 p-8 rounded-2xl border border-white/10">
                  <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
                     <BookUser className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold text-white">For Students</h2>
                  <p className="mt-4 text-muted-foreground">Apply with confidence. Our AI shields you from scams, verifying every job so you can focus on building your career. Get detailed insights into why a job is trusted.</p>
                  <Button variant="link" asChild className="p-0 mt-4 text-primary h-auto">
                    <Link href="/dashboard">Explore Jobs <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
              </div>
              <div className="bg-card/20 p-8 rounded-2xl border border-white/10">
                   <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
                     <Briefcase className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold text-white">For Employers</h2>
                  <p className="mt-4 text-muted-foreground">Attract top student talent. A high Trust Score builds credibility and shows candidates you are a legitimate, vetted employer, increasing your application quality.</p>
                   <Button variant="link" asChild className="p-0 mt-4 text-primary h-auto">
                    <Link href="/dashboard/hr">Post a Job <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
              </div>
          </div>
        </section>

         <section id="cta" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to Secure Your Future?</h2>
              <p className="mt-4 text-muted-foreground">Join TrustLink today and step into a world of verified, scam-free job opportunities. Your dream job is waiting.</p>
              <Button size="lg" asChild className="mt-8">
                  <Link href="/register">Sign Up for Free</Link>
              </Button>
            </div>
        </section>

      </main>

      <footer className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid md:grid-cols-3 gap-8">
                <div>
                   <Link href="/" className="flex items-center gap-2" prefetch={false}>
                      <Logo className="h-8 w-8 text-primary" />
                      <span className="text-xl font-bold text-white">TrustLink</span>
                    </Link>
                    <p className="text-muted-foreground mt-2 text-sm">AI-powered verification for fake-free jobs and internships.</p>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-white">Platform</h4>
                    <nav className="mt-4 flex flex-col gap-2">
                        <Link href="/verify" className="text-sm text-muted-foreground hover:text-primary">Verify a Job</Link>
                    </nav>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Company</h4>
                    <nav className="mt-4 flex flex-col gap-2">
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">About Us</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Contact</Link>
                    </nav>
                  </div>
                </div>
                <div>
                    <h4 className="font-semibold text-white">Get Started</h4>
                    <div className="mt-4 flex gap-2">
                      <Button asChild size="sm">
                        <Link href="/register">Register</Link>
                      </Button>
                       <Button asChild size="sm" variant="secondary">
                        <Link href="/login">Login</Link>
                      </Button>
                    </div>
                </div>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-muted-foreground">
              <p>&copy; {new Date().getFullYear()} TrustLink. Built for the modern student.</p>
            </div>
        </div>
      </footer>
    </div>
  );
}
