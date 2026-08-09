import { z } from "zod";
import { JobSchema } from "../types/job.type";

export const CreateJobDTO = JobSchema.omit({ postedBy: true });
export type CreateJobDTO = z.infer<typeof CreateJobDTO>;

export const UpdateJobDTO = JobSchema.partial();
export type UpdateJobDTO = z.infer<typeof UpdateJobDTO>;

// Query params for GET /jobs — all optional, parsed from req.query
export const JobQueryDTO = z.object({
    keyword: z.string().optional(),
    location: z.string().optional(),
    type: z.string().optional(), // comma-separated list e.g. "Full-time,Remote"
    salaryMin: z.coerce.number().optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(50).default(10)
});
export type JobQueryDTO = z.infer<typeof JobQueryDTO>;

// Admin — list query supports filtering by status/company as well
export const AdminJobQueryDTO = z.object({
    keyword: z.string().optional(),
    status: z.string().optional(), // comma-separated: "Draft,Published,Closed"
    company: z.string().optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(50).default(10)
});
export type AdminJobQueryDTO = z.infer<typeof AdminJobQueryDTO>;
