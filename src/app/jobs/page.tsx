import { Header } from '@/components/app/header';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getJobs, type Job } from '@/lib/jobs';
import { Briefcase, MapPin, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';

function JobCard({ job }: { job: Job }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">{job.title}</CardTitle>
        <CardDescription>{job.companyName}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            <span className="capitalize">{job.type}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <IndianRupee className="h-4 w-4" />
            <span>{job.salary}</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3">{job.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
         <p className="text-xs text-muted-foreground">
            Posted {formatDistanceToNow(job.postedAt, { addSuffix: true })}
        </p>
        <Button>Apply Now</Button>
      </CardFooter>
    </Card>
  )
}


export default function JobsPage() {
  const jobs = getJobs();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-muted/20">
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold font-headline text-primary">Job & Internship Board</h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Explore the latest opportunities from our network of verified companies.
              </p>
            </div>

            {jobs.length > 0 ? (
                <div className="space-y-6 max-w-4xl mx-auto">
                    {jobs.map(job => <JobCard key={job.id} job={job} />)}
                </div>
            ) : (
                <div className="text-center py-16 px-4">
                    <Card className="max-w-md mx-auto">
                        <CardHeader>
                            <CardTitle>No Jobs Yet</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">No jobs have been posted yet. Please check back soon!</p>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
      </main>
    </div>
  );
}
