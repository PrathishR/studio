
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons/logo';
import {
  Menu,
  Twitter,
  Github,
  Linkedin,
} from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="w-full">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center gap-2" prefetch={false}>
              <Logo className="h-8 w-8 text-foreground" />
              <span className="text-xl font-bold text-foreground">TrustLink</span>
            </Link>
            <div className="flex items-center gap-2">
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

      <main className="flex-1 flex items-center">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src={heroImage?.imageUrl ?? 'https://placehold.co/600x500'}
                alt={heroImage?.description ?? 'Illustration'}
                width={600}
                height={500}
                className="rounded-xl mx-auto animate-float-up"
                data-ai-hint={heroImage?.imageHint ?? 'illustration handshake'}
              />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-tight">
                <span className="text-yellow-400">Internship & Job</span>
                <br />
                Verification
              </h1>
              <p className="text-lg text-muted-foreground max-w-md mx-auto md:mx-0 mt-6">
                Our AI-powered platform protects students from job scams, ensuring every opportunity is genuine and safe. Apply with confidence.
              </p>
              <div className="mt-8 flex gap-4 justify-center md:justify-start">
                <Button size="lg" asChild>
                  <Link href="/dashboard">Get Started</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
