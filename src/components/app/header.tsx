'use client';

import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Logo } from '@/components/icons/logo';

export function Header() {
  // This would come from an auth context in a real app
  const userPhone = '+91 98765 43210';
  const isLoggedIn = true; // Assuming the user is logged in

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <Link href="/" className="flex items-center gap-2 mr-8" prefetch={false}>
            <Logo className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold text-primary">TrustLink</span>
          </Link>
          <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
             <Link
              href="/jobs"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Jobs
            </Link>
          </nav>
          <div className="flex flex-1 items-center justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full" suppressHydrationWarning>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="User" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  {isLoggedIn && (
                    <span className="absolute bottom-0 right-0 block h-2 w-2 rounded-full bg-green-500 ring-2 ring-background" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">User</p>
                    <p className="text-xs leading-none text-muted-foreground">{userPhone}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/">Log out</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
    </>
  );
}
