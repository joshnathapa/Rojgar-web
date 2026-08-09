import { z } from "zod";

const BenefitSchema = z.object({
    title: z.string().min(1),
    description: z.string().min(1)
});

export const JobSchema = z.object({
    title: z.string().min(1, "Title is required"),
    company: z.string().min(1, "Company is required"),
    companyId: z.string().optional(), // optional link to a Company document
    department: z.string().optional(), // e.g. "Engineering Department" — admin job management
    team: z.string().optional(),
    category: z.string().optional(), // e.g. "Product Design" — used for breadcrumbs
    location: z.string().min(1, "Location is required"),
    salaryMin: z.number().nonnegative().optional(),
    salaryMax: z.number().nonnegative().optional(),
    salaryLabel: z.string().optional(), // e.g. "$140k - $180k" or "$80/hr" for display
    type: z.enum(["Full-time", "Part-time", "Contract", "Remote", "Internship"]),
    skills: z.array(z.string()).default([]),
    description: z.string().optional(),
    about: z.array(z.string()).default([]), // "About the Role" paragraphs
    requirements: z.array(z.string()).default([]), // "Key Requirements" bullets
    benefits: z.array(BenefitSchema).default([]), // "Benefits & Perks"
    openPositions: z.number().int().positive().default(1),
    deadline: z.coerce.date().optional(),
    address: z.string().optional(), // full street address for the Location card
    urgent: z.boolean().default(false),
    status: z.enum(["Draft", "Published", "Closed"]).default("Published"),
    postedBy: z.string().optional() // user id of the poster (admin/employer)
});
export type JobType = z.infer<typeof JobSchema>;
