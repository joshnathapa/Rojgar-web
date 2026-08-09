import { z } from "zod";

export const CompanySchema = z.object({
    name: z.string().min(1, "Company name is required"),
    industry: z.string().min(1, "Industry is required"),
    contactEmail: z.email("Invalid email address"),
    contactPhone: z.string().optional(),
    website: z.string().optional(),
    status: z.enum(["Active", "Inactive", "Pending"]).default("Pending"),
    logoUrl: z.string().optional()
});
export type CompanyType = z.infer<typeof CompanySchema>;
