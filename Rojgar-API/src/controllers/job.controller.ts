import { Request, Response } from "express";
import { z } from "zod";
import { JobService } from "../services/job.service";
import { CreateJobDTO, UpdateJobDTO, JobQueryDTO, AdminJobQueryDTO } from "../dtos/job.dto";
import { ApiResponseHelper } from "../utils/apihelper.util";

const jobService = new JobService();

export class JobController {
    async createJob(req: Request, res: Response) {
        try {
            const parsed = CreateJobDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const postedBy = (req.user as any)?._id;
            const job = await jobService.createJob(parsed.data, postedBy);
            return ApiResponseHelper.success(res, job, "Job posted successfully", 201);
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async getJobs(req: Request, res: Response) {
        try {
            const parsed = JobQueryDTO.safeParse(req.query);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const { jobs, meta } = await jobService.getJobs(parsed.data);
            return ApiResponseHelper.success(res, jobs, "Jobs fetched successfully", 200, meta);
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async getJobsForAdmin(req: Request, res: Response) {
        try {
            const parsed = AdminJobQueryDTO.safeParse(req.query);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const { jobs, meta, counts } = await jobService.getJobsForAdmin(parsed.data);
            return ApiResponseHelper.success(res, { jobs, counts }, "Jobs fetched successfully", 200, meta);
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async getJobById(req: Request, res: Response) {
        try {
            const job = await jobService.getJobById(req.params.id);
            return ApiResponseHelper.success(res, job, "Job fetched successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async updateJob(req: Request, res: Response) {
        try {
            const parsed = UpdateJobDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const job = await jobService.updateJob(req.params.id, parsed.data);
            return ApiResponseHelper.success(res, job, "Job updated successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    async deleteJob(req: Request, res: Response) {
        try {
            await jobService.deleteJob(req.params.id);
            return ApiResponseHelper.success(res, null, "Job deleted successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }
}
