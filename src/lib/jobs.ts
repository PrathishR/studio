export type Job = {
  id: string;
  title: string;
  companyName: string;
  type: 'internship' | 'full-time' | 'part-time';
  location: string;
  salary: string;
  description: string;
  postedAt: Date;
};

// In-memory store for jobs. Resets on server restart.
const jobs: Job[] = [];

export const getJobs = (): Job[] => {
  return jobs.sort((a, b) => b.postedAt.getTime() - a.postedAt.getTime());
};

export const addJob = (jobData: Omit<Job, 'id' | 'postedAt'>) => {
  const newJob: Job = {
    ...jobData,
    id: crypto.randomUUID(),
    postedAt: new Date(),
  };
  jobs.push(newJob);
  return newJob;
};
