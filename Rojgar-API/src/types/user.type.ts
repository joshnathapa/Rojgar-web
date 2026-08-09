import { z } from "zod";

const ResumeExperienceSchema = z.object({
    title: z.string().min(1),
    company: z.string().min(1),
    period: z.string().min(1),
    bullets: z.array(z.string()).default([])
});

const ResumeEducationSchema = z.object({
    degree: z.string().min(1),
    school: z.string().min(1),
    period: z.string().min(1)
});

const ResumeLanguageSchema = z.object({
    name: z.string().min(1),
    level: z.string().min(1)
});

const ResumeCertificationSchema = z.object({
    name: z.string().min(1),
    issuer: z.string().optional()
});

export const ResumeSchema = z.object({
    title: z.string().optional(), // e.g. "Senior Product Designer"
    location: z.string().optional(),
    summary: z.string().optional(),
    skills: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    experience: z.array(ResumeExperienceSchema).default([]),
    education: z.array(ResumeEducationSchema).default([]),
    languages: z.array(ResumeLanguageSchema).default([]),
    certifications: z.array(ResumeCertificationSchema).default([]),
    awards: z.array(z.string()).default([])
});
export type ResumeType = z.infer<typeof ResumeSchema>;

export const UserSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.email("Invalid email address"),
    username: z.string().min(3, "Username must be at least 3 characters long"),
    phoneNumber: z.string().optional(),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    role: z.enum(["admin", "user"]).default("user"),
    status: z.enum(["active", "suspended"]).default("active"),
    imageUrl: z.string().optional(),
    resume: ResumeSchema.optional()
});
export type UserType = z.infer<typeof UserSchema>;