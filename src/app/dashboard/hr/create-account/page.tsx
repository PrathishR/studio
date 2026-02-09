import Link from 'next/link';
import { Header } from '@/components/app/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function CreateHrAccountPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">HR Registration (Step 2/2)</CardTitle>
            <CardDescription>Please provide your company details to complete your account.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="company-name">Company Name</Label>
                <Input id="company-name" type="text" placeholder="Your Company LLC" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="company-id">Company ID</Label>
                <Input id="company-id" type="text" placeholder="e.g., CIN/GSTIN" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Company Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+91 xxxxx xxxxx" required />
              </div>
              <Button asChild className="w-full">
                <Link href="/dashboard/hr">Create Account & Go to Dashboard</Link>
              </Button>
            </div>
             <div className="mt-4 text-center text-sm">
              <Link href="/login?role=hr" className="underline text-primary">
                Back to previous step
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
