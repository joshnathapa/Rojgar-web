import { z } from "zod";

// unified status list — covers both the job-seeker "My Applications" view
// and the admin "Application Management" view
export const APPLICATION_STATUSES = [
    "Applied",
    "Reviewing",
    "Shortlisted",
    "Interview",
    "Rejected",
    "Offer Received",
    "Hired"
] as const;

export const APPLICATION_SOURCES = [
    "Direct Job Board",
    "LinkedIn Referral",
    "Agency Partner",
    "Direct Outreach"
] as const;

export const ApplicationSchema = z.object({
    user: z.string(), // User _id
    job: z.string(), // Job _id
    status: z.enum(APPLICATION_STATUSES).default("Applied"),
    source: z.enum(APPLICATION_SOURCES).default("Direct Job Board"),
    nextStep: z.string().optional(),
    nextStepDate: z.coerce.date().optional()
});
export type ApplicationType = z.infer<typeof ApplicationSchema>;
