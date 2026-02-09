import { Header } from '@/components/app/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function HrDashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 flex items-center justify-center">
          <Card className="w-full max-w-2xl text-center">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-primary">HR Dashboard</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground">
                This section is under construction. Soon, you will be able to post and manage your job listings here.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
