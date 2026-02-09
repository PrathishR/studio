import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons/logo';
import {
  Menu,
  ShieldCheck,
  Gauge,
  UserCheck,
  FileText,
  Bot,
  ClipboardCheck,
  Send,
  Twitter,
  Github,
  Linkedin,
} from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

const featureCards = [
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'AI-Powered Verification',
    description:
      'Our advanced AI analyzes job descriptions, company profiles, and recruiter identities to detect red flags and ensure legitimacy.',
  },
  {
    icon: <Gauge className="h-10 w-10 text-primary" />,
    title: 'Comprehensive Trust Score',
    description:
      'We provide a simple, data-driven Trust Score for every listing, so you can quickly assess opportunities and apply with confidence.',
  },
  {
    icon: <UserCheck className="h-10 w-10 text-primary" />,
    title: 'Verified Recruiters',
    description:
      'Connect with recruiters and companies that have been vetted by our system, reducing the risk of scams and fraudulent offers.',
  },
];

const howItWorksSteps = [
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: '1. Submit a Posting',
    description: 'Paste a job description or upload a screenshot of a job post you want to verify.',
  },
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: '2. AI Analysis',
    description: 'Our AI performs a multi-layered analysis of the content, source, and associated profiles.',
  },
  {
    icon: <ClipboardCheck className="h-8 w-8 text-primary" />,
    title: '3. Get Results',
    description: 'Receive a detailed report with a Trust Score, red flags, and consistency checks in seconds.',
  },
  {
    icon: <Send className="h-8 w-8 text-primary" />,
    title: '4. Apply with Confidence',
    description: 'Use our verified job board to find and apply for opportunities you can trust.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2" prefetch={false}>
              <Logo className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">TrustLink</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="#features"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Features
              </Link>
              <Link
                href="#how-it-works"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                How It Works
              </Link>
            </nav>
            <div className="flex items-center gap-2">
              <Button variant="ghost" asChild className="hidden md:inline-flex">
                <Link href="/dashboard">Log In</Link>
              </Button>
              <Button asChild>
                <Link href="/dashboard">Get Started</Link>
              </Button>
              <div className="md:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Menu className="h-6 w-6" />
                      <span className="sr-only">Toggle Menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right">
                    <div className="grid gap-4 py-6">
                      <Link href="#features" className="text-lg font-medium text-muted-foreground">
                        Features
                      </Link>
                      <Link href="#how-it-works" className="text-lg font-medium text-muted-foreground">
                        How It Works
                      </Link>
                      <Separator />
                      <Button asChild>
                        <Link href="/dashboard">Get Started</Link>
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
                Find Your Future,
                <br />
                <span className="text-primary">Fake-Free.</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
                TrustLink leverages cutting-edge AI to verify every job posting, protecting students
                from scams and ensuring every opportunity is genuine and safe.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button size="lg" asChild>
                  <Link href="/dashboard">Verify a Job</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://picsum.photos/seed/professionals/600/500"
                alt="Students collaborating on a project"
                width={600}
                height={500}
                className="rounded-xl shadow-2xl mx-auto"
                data-ai-hint="professional students collaboration"
              />
            </div>
          </div>
        </section>

        <section id="features" className="bg-secondary py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">Why TrustLink is the Only Platform You Need</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Stop wasting time on dead-end applications. We provide the tools you need to build a career with confidence.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {featureCards.map(card => (
                <Card key={card.title} className="text-center">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">{card.icon}</div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <CardTitle className="text-xl">{card.title}</CardTitle>
                    <CardDescription>{card.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">A Seamless, Secure Job Search in 4 Steps</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Our process is designed to be simple for you and tough on scammers.
              </p>
            </div>
            <div className="max-w-4xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8">
              {howItWorksSteps.map(step => (
                <div key={step.title} className="text-center">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-secondary mx-auto mb-4">
                    {step.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
             <div className="py-16 sm:py-24 grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
                <div className="md:col-span-3">
                  <h2 className="text-3xl font-bold tracking-tight">Ready to Find Your Dream Internship?</h2>
                  <p className="mt-4 text-lg text-muted-foreground">
                    Sign up today and start your job search with the peace of mind you deserve.
                  </p>
                </div>
                <div className="md:col-span-2 flex justify-start md:justify-end">
                  <Button size="lg" asChild>
                    <Link href="/dashboard">Get Started Now</Link>
                  </Button>
                </div>
             </div>
          </div>
        </section>

      </main>

      <footer className="border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Logo className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-foreground">TrustLink</span>
              </div>
              <p className="text-muted-foreground max-w-xs">
                AI-Powered Fake Job Detection to protect students and build careers with confidence.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2">
                <li><Link href="#features" className="text-muted-foreground hover:text-primary">Features</Link></li>
                <li><Link href="/dashboard" className="text-muted-foreground hover:text-primary">Verify a Job</Link></li>
              </ul>
            </div>
             <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Contact</Link></li>
              </ul>
            </div>
          </div>
          <Separator className="my-8" />
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} TrustLink. All rights reserved.</p>
            <div className="flex gap-4 mt-4 sm:mt-0">
               <Link href="#"><Twitter className="h-5 w-5 hover:text-primary" /></Link>
               <Link href="#"><Github className="h-5 w-5 hover:text-primary" /></Link>
               <Link href="#"><Linkedin className="h-5 w-5 hover:text-primary" /></Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const Separator = () => <hr className="border-border" />;
