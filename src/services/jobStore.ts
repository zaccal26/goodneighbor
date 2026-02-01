import { Job, JobStatus } from "@/src/types/job";
import { createJob, updateJobStatus } from "@/src/services/jobService";

let jobs: Job[] = [];

export function seedOneJob() {
  if (jobs.length === 0) jobs = [createJob()];
  return jobs[0];
}

export function getJobs() {
  return jobs;
}

export function setJobStatus(jobId: string, next: JobStatus) {
  jobs = jobs.map((j) => (j.id === jobId ? updateJobStatus(j, next) : j));
  return jobs.find((j) => j.id === jobId);
}
