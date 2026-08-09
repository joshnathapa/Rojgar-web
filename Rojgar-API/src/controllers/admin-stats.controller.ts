import { Request, Response } from "express";
import { AdminStatsService } from "../services/admin-stats.service";
import { ApiResponseHelper } from "../utils/apihelper.util";

const adminStatsService = new AdminStatsService();

export class AdminStatsController {
    async getDashboardStats(req: Request, res: Response) {
        try {
            const stats = await adminStatsService.getDashboardStats();
            return ApiResponseHelper.success(res, stats, "Dashboard stats fetched successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async getReportsStats(req: Request, res: Response) {
        try {
            const stats = await adminStatsService.getReportsStats();
            return ApiResponseHelper.success(res, stats, "Report stats fetched successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }
}
