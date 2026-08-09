import { z } from "zod";
import { ApplicationSchema, APPLICATION_STATUSES } from "../types/application.type";

// what the applicant sends — just the job they're applying to
export const CreateApplicationDTO = z.object({
    job: z.string().min(1, "Job id is required")
});
export type CreateApplicationDTO = z.infer<typeof CreateApplicationDTO>;

// admin/recruiter updating status + next step
export const UpdateApplicationStatusDTO = z.object({
    status: z.enum(APPLICATION_STATUSES).optional(),
    nextStep: z.string().optional(),
    nextStepDate: z.coerce.date().optional()
});
export type UpdateApplicationStatusDTO = z.infer<typeof UpdateApplicationStatusDTO>;

// admin — list query params
export const AdminApplicationQueryDTO = z.object({
    search: z.string().optional(),
    status: z.string().optional(), // comma-separated
    company: z.string().optional(), // exact company name — dropdown filter
    jobTitle: z.string().optional(), // exact job title — dropdown filter
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(50).default(10)
});
export type AdminApplicationQueryDTO = z.infer<typeof AdminApplicationQueryDTO>;

export { ApplicationSchema };
