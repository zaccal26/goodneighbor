import { Job } from "@/src/types/job";
import { transitionJob } from "@/src/services/jobStateMachine";

export function runStateMachineTest() {
  let job: Job = { id: "1", status: "posted" };

  job = transitionJob(job, "payment_held");
  job = transitionJob(job, "in_progress");
  job = transitionJob(job, "submitted_for_approval");
  job = transitionJob(job, "completed");

  return job;
}
