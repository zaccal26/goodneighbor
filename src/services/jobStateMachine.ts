import { Job, JobStatus } from "@/src/types/job";

const allowed: Record<JobStatus, JobStatus[]> = {
  posted: ["payment_held"],
  payment_held: ["in_progress"],
  in_progress: ["submitted_for_approval"],
  submitted_for_approval: ["completed", "disputed"],
  disputed: ["completed"],
  completed: [],
};

export function canTransition(from: JobStatus, to: JobStatus) {
  return allowed[from].includes(to);
}

export function transitionJob(job: Job, to: JobStatus): Job {
  if (!canTransition(job.status, to)) {
    throw new Error(`Invalid transition: ${job.status} → ${to}`);
  }
  return { ...job, status: to };
}
