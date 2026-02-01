export type JobStatus =
  | "posted"
  | "payment_held"
  | "in_progress"
  | "submitted_for_approval"
  | "completed"
  | "disputed";

export type UserRole = "requester" | "helper";

export interface Job {
  id: string;
  status: JobStatus;
}
