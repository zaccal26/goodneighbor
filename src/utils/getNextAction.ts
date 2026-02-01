import { Job, UserRole } from "@/src/types/job";

export function getNextAction(job: Job, role: UserRole): string {
  if (role === "requester") {
    switch (job.status) {
      case "posted":
        return "Review offers";
      case "payment_held":
        return "Wait for job to start";
      case "submitted_for_approval":
        return "Approve or dispute work";
      default:
        return "No action required";
    }
  }

  if (role === "helper") {
    switch (job.status) {
      case "posted":
        return "Make an offer";
      case "payment_held":
        return "Start job";
      case "in_progress":
        return "Submit completion proof";
      default:
        return "No action required";
    }
  }

  return "No action required";
}
