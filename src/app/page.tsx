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
            <Link href="#problem" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Problem</Link>
            <Link href="#solution" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Solution</Link>
            <Link href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">How It Works</Link>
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

        <section id="problem" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
           <div className="text-center max-w-3xl mx-auto">
             <h2 className="text-3xl md:text-4xl font-bold text-white">The Student&apos;s Dilemma</h2>
             <p className="mt-4 text-muted-foreground">Students face a minefield of fake internships, misleading job offers, and costly scams, causing financial loss and career confusion.</p>
           </div>
           <div className="mt-12 grid md:grid-cols-3 gap-8">
             <FeatureCard
                icon={AlertTriangle}
                title="Fake Internships"
                description="Scammers create phantom companies and roles to exploit students for free labor or steal personal information."
             />
             <FeatureCard
                icon={Briefcase}
                title="Misleading Job Offers"
                description="Job descriptions with unrealistic salary promises and vague responsibilities lure unsuspecting students."
             />
             <FeatureCard
                icon={ShieldCheck}
                title="Lack of Verification"
                description="Most job portals lack robust verification, making it easy for fraudulent postings to slip through the cracks."
             />
           </div>
        </section>
        
        <section id="solution" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-card/20 rounded-3xl">
          <div className="text-center max-w-3xl mx-auto">
             <h2 className="text-3xl md:text-4xl font-bold text-white">The AI-Powered Solution</h2>
             <p className="mt-4 text-muted-foreground">TrustLink provides a multi-layered defense system, analyzing multiple signals to ensure the authenticity of every job posting.</p>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={BarChart}
              title="Trust Meter"
              description="Every post gets a Trust Score based on signals like email domain, company registration, and domain age. Low scores trigger restrictions."
            />
            <FeatureCard
              icon={SearchCheck}
              title="AI-Generated Red Flags"
              description="Our AI analyzes job descriptions for suspicious phrases (e.g., 'onboarding fee') and explains the risk to students."
            />
            <FeatureCard
              icon={UserCheck}
              title="Recruiter Identity Check"
              description="We verify if the recruiter belongs to the company by checking email, LinkedIn profile, and role relevance."
            />
             <FeatureCard
              icon={Linkedin}
              title="LinkedIn Activity Analysis"
              description="Our AI assesses content diversity on a company's LinkedIn page. A flood of only job ads is a major red flag."
            />
            <FeatureCard
              icon={FileCheck}
              title="Validation Checks"
              description="We cross-reference office locations, phone numbers, and online complaint patterns to detect inconsistencies."
            />
             <FeatureCard
              icon={Shield}
              title="Holistic Scoring"
              description="We don't block jobs based on one signal—we correlate multiple trust signals before you ever see the posting."
            />
          </div>
        </section>

        <section id="how-it-works" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto">
             <h2 className="text-3xl md:text-4xl font-bold text-white">How It Works</h2>
             <p className="mt-4 text-muted-foreground">A simple, transparent process to ensure your safety and confidence in every application.</p>
          </div>
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 flex flex-col items-center text-center">
                <div className="bg-card border-2 border-primary/30 h-20 w-20 rounded-full flex items-center justify-center">
                   <span className="text-3xl font-bold text-primary">1</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">Submit Posting</h3>
              </div>
              <div className="text-center md:text-left flex-1">
                <p className="text-muted-foreground">An employer posts a job, or a student submits a posting for verification. Our system accepts job descriptions, images, or URLs.</p>
              </div>
            </div>

            <div className="h-16 w-px bg-border mx-auto md:ml-10" />

            <div className="flex flex-col md:flex-row items-start gap-8">
               <div className="flex-shrink-0 flex flex-col items-center text-center">
                <div className="bg-card border-2 border-primary/30 h-20 w-20 rounded-full flex items-center justify-center">
                   <span className="text-3xl font-bold text-primary">2</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">AI Analysis</h3>
              </div>
              <div className="flex-1 w-full">
                 <p className="text-muted-foreground text-center md:text-left mb-6">Our AI engine performs a multi-layered analysis, checking dozens of data points in real-time.</p>
                 <div className="grid sm:grid-cols-2 gap-4">
                    <MiniFeatureCard icon={ScanText} title="Content Analysis" description="Scans job description for suspicious language and phrases." />
                    <MiniFeatureCard icon={UserCheck} title="Identity Verification" description="Cross-references recruiter details with company records." />
                    <MiniFeatureCard icon={Linkedin} title="Activity Analysis" description="Evaluates content diversity on the company's LinkedIn page." />
                    <MiniFeatureCard icon={GitCompareArrows} title="Cross-Validation" description="Verifies location, contact info, and online reputation." />
                 </div>
              </div>
            </div>

            <div className="h-16 w-px bg-border mx-auto md:ml-10" />

             <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 flex flex-col items-center text-center">
                <div className="bg-card border-2 border-primary/30 h-20 w-20 rounded-full flex items-center justify-center">
                   <span className="text-3xl font-bold text-primary">3</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">Generate Score</h3>
              </div>
              <div className="text-center md:text-left flex-1">
                <p className="text-muted-foreground">All data points are synthesized into a single, easy-to-understand Trust Score. Posts with low scores are flagged and may be restricted.</p>
              </div>
            </div>

            <div className="h-16 w-px bg-border mx-auto md:ml-10" />
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 flex flex-col items-center text-center">
                <div className="bg-card border-2 border-primary/30 h-20 w-20 rounded-full flex items-center justify-center">
                   <span className="text-3xl font-bold text-primary">4</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">Apply with Confidence</h3>
              </div>
              <div className="text-center md:text-left flex-1">
                <p className="text-muted-foreground">Students can browse and apply to a curated list of verified, high-trust job opportunities, free from the worry of scams.</p>
              </div>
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
                        <Link href="#problem" className="text-sm text-muted-foreground hover:text-primary">Problem</Link>
                        <Link href="#solution" className="text-sm text-muted-foreground hover:text-primary">Solution</Link>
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
