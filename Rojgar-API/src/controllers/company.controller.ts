import { Request, Response } from "express";
import { z } from "zod";
import { CompanyService } from "../services/company.service";
import { CreateCompanyDTO, UpdateCompanyDTO, CompanyListQueryDTO } from "../dtos/company.dto";
import { ApiResponseHelper } from "../utils/apihelper.util";

const companyService = new CompanyService();

export class CompanyController {
    async createCompany(req: Request, res: Response) {
        try {
            const parsed = CreateCompanyDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const filename = req.file?.filename;
            const companyData = {
                ...parsed.data,
                ...(filename && { logoUrl: "/uploads/" + filename })
            };
            const company = await companyService.createCompany(companyData);
            return ApiResponseHelper.success(res, company, "Company created successfully", 201);
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async getCompanies(req: Request, res: Response) {
        try {
            const parsed = CompanyListQueryDTO.safeParse(req.query);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const { companies, meta, counts } = await companyService.getCompanies(parsed.data);
            return ApiResponseHelper.success(res, { companies, counts }, "Companies fetched successfully", 200, meta);
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async getCompanyById(req: Request, res: Response) {
        try {
            const company = await companyService.getCompanyById(req.params.id);
            return ApiResponseHelper.success(res, company, "Company fetched successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async updateCompany(req: Request, res: Response) {
        try {
            const parsed = UpdateCompanyDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const filename = req.file?.filename;
            const companyData = {
                ...parsed.data,
                ...(filename && { logoUrl: "/uploads/" + filename })
            };
            const company = await companyService.updateCompany(req.params.id, companyData);
            return ApiResponseHelper.success(res, company, "Company updated successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async deleteCompany(req: Request, res: Response) {
        try {
            await companyService.deleteCompany(req.params.id);
            return ApiResponseHelper.success(res, null, "Company deleted successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }
}
