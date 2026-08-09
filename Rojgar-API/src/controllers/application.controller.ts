import { Request, Response } from "express";
import { z } from "zod";
import { ApplicationService } from "../services/application.service";
import { CreateApplicationDTO, UpdateApplicationStatusDTO, AdminApplicationQueryDTO } from "../dtos/application.dto";
import { ApiResponseHelper } from "../utils/apihelper.util";

const applicationService = new ApplicationService();

export class ApplicationController {
    async apply(req: Request, res: Response) {
        try {
            const parsed = CreateApplicationDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const userId = (req.user as any)?._id;
            const application = await applicationService.applyToJob(userId, parsed.data.job);
            return ApiResponseHelper.success(res, application, "Application submitted successfully", 201);
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async getMine(req: Request, res: Response) {
        try {
            const userId = (req.user as any)?._id;
            const { applications, stats } = await applicationService.getMyApplications(userId);
            return ApiResponseHelper.success(res, { applications, stats }, "Applications fetched successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async getAllForAdmin(req: Request, res: Response) {
        try {
            const parsed = AdminApplicationQueryDTO.safeParse(req.query);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const { applications, meta, stats } = await applicationService.getAllForAdmin(parsed.data);
            return ApiResponseHelper.success(res, { applications, stats }, "Applications fetched successfully", 200, meta);
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async updateStatus(req: Request, res: Response) {
        try {
            const parsed = UpdateApplicationStatusDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const application = await applicationService.updateStatus(req.params.id, parsed.data);
            return ApiResponseHelper.success(res, application, "Application updated successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async getByIdForAdmin(req: Request, res: Response) {
        try {
            const application = await applicationService.getByIdForAdmin(req.params.id);
            return ApiResponseHelper.success(res, application, "Application fetched successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async withdraw(req: Request, res: Response) {
        try {
            const userId = (req.user as any)?._id;
            await applicationService.withdraw(req.params.id, userId);
            return ApiResponseHelper.success(res, null, "Application withdrawn successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }
}
