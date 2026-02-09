import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons/logo';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="bg-card shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center gap-2" prefetch={false}>
              <Logo className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">TrustLink</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary">Home</Link>
              <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary">Info</Link>
              <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary">Service</Link>
              <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary">Contact</Link>
            </nav>
            <div className="hidden md:flex">
               <Button asChild>
                <Link href="/dashboard">Get Started</Link>
              </Button>
            </div>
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
                    <Link href="#" className="text-lg font-medium">Home</Link>
                    <Link href="#" className="text-lg font-medium text-muted-foreground">Info</Link>
                    <Link href="#" className="text-lg font-medium text-muted-foreground">Service</Link>
                    <Link href="#" className="text-lg font-medium text-muted-foreground">Contact</Link>
                     <Button asChild>
                      <Link href="/dashboard">Get Started</Link>
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground tracking-tighter mix-blend-multiply">
                Internship Opportunity Job
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg mx-auto md:mx-0">
                TrustLink leverages cutting-edge AI to verify every job posting, protecting students from scams and ensuring every opportunity is genuine and safe.
              </p>
              <Button size="lg" asChild>
                <Link href="/dashboard">See More</Link>
              </Button>
            </div>
            <div>
              <Image
                src="https://picsum.photos/seed/internship/600/500"
                alt="Internship opportunity illustration"
                width={600}
                height={500}
                className="rounded-lg mx-auto"
                data-ai-hint="internship opportunity student"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card border-t">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
              <p>&copy; {new Date().getFullYear()} TrustLink. All rights reserved.</p>
          </div>
      </footer>
    </div>
  );
}
