import { Job, JobStatus } from "@/src/types/job";
import { transitionJob } from "@/src/services/jobStateMachine";

function makeId() {
  // v0-safe ID generator (works everywhere in RN/Expo)
  return `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
}

export function createJob(): Job {
  return {
    id: makeId(),
    status: "posted",
  };
}

export function updateJobStatus(job: Job, next: JobStatus): Job {
  return transitionJob(job, next);
}
