import { Request, Response } from "express";
import { SavedJobService } from "../services/saved-job.service";
import { ApiResponseHelper } from "../utils/apihelper.util";

const savedJobService = new SavedJobService();

export class SavedJobController {
    async toggle(req: Request, res: Response) {
        try {
            const userId = (req.user as any)?._id;
            const { jobId } = req.params;
            const result = await savedJobService.toggle(userId, jobId);
            return ApiResponseHelper.success(
                res,
                result,
                result.saved ? "Job saved" : "Job removed from saved"
            );
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async getMine(req: Request, res: Response) {
        try {
            const userId = (req.user as any)?._id;
            const savedJobs = await savedJobService.getMine(userId);
            return ApiResponseHelper.success(res, savedJobs, "Saved jobs fetched successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }
}
