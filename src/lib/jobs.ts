import fs from 'fs';
import path from 'path';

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

// Define the path to the jobs.json file
const jobsFilePath = path.join(process.cwd(), 'src', 'lib', 'jobs.json');

// Helper to ensure the directory and file exist
function initializeJobsFile() {
    const dir = path.dirname(jobsFilePath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(jobsFilePath)) {
        fs.writeFileSync(jobsFilePath, '[]', 'utf8');
    }
}

// Read jobs from jobs.json
function readJobs(): Job[] {
    initializeJobsFile();
    try {
        const fileData = fs.readFileSync(jobsFilePath, 'utf8');
        // Handle empty file case
        if (fileData.trim() === '') {
            return [];
        }
        const jobsFromFile = JSON.parse(fileData);
        // Convert date strings back to Date objects
        return jobsFromFile.map((job: any) => ({
            ...job,
            postedAt: new Date(job.postedAt),
        }));
    } catch (error) {
        console.error('Error reading or parsing jobs.json:', error);
        // If file is corrupt, overwrite with empty array to prevent future errors
        fs.writeFileSync(jobsFilePath, '[]', 'utf8');
        return [];
    }
}

// Write jobs to jobs.json
function writeJobs(jobs: Job[]) {
    initializeJobsFile();
    fs.writeFileSync(jobsFilePath, JSON.stringify(jobs, null, 2), 'utf8');
}


export const getJobs = (): Job[] => {
  const jobs = readJobs();
  return jobs.sort((a, b) => b.postedAt.getTime() - a.postedAt.getTime());
};

export const addJob = (jobData: Omit<Job, 'id' | 'postedAt'>) => {
  const jobs = readJobs();
  const newJob: Job = {
    ...jobData,
    id: crypto.randomUUID(),
    postedAt: new Date(),
  };
  const updatedJobs = [newJob, ...jobs];
  writeJobs(updatedJobs);
  return newJob;
};
