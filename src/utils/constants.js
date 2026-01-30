export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const ROLES = {
  CLIENT: "client",
  FREELANCER: "freelancer",
};

export const JOB_STATUS = {
  OPEN: "open",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

export const PROPOSAL_STATUS = {
  PENDING: "pending",
  ACCEPTED: "accepted",
  REJECTED: "rejected",
  WITHDRAWN: "withdrawn",
};
