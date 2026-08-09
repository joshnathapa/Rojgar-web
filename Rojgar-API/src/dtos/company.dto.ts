import { z } from "zod";
import { CompanySchema } from "../types/company.type";

export const CreateCompanyDTO = CompanySchema;
export type CreateCompanyDTO = z.infer<typeof CreateCompanyDTO>;

export const UpdateCompanyDTO = CompanySchema.partial();
export type UpdateCompanyDTO = z.infer<typeof UpdateCompanyDTO>;

export const CompanyListQueryDTO = z.object({
    search: z.string().optional(),
    status: z.enum(["Active", "Inactive", "Pending"]).optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(50).default(10)
});
export type CompanyListQueryDTO = z.infer<typeof CompanyListQueryDTO>;
