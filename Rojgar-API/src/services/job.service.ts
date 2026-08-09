import { JobMongoRepository } from "../repositories/job.repository";
import { CreateJobDTO, UpdateJobDTO, JobQueryDTO, AdminJobQueryDTO } from "../dtos/job.dto";
import { HttpException } from "../exceptions/http-exception";

const jobRepository = new JobMongoRepository();

export class JobService {
    async createJob(data: CreateJobDTO, postedBy: string) {
        return jobRepository.create({ ...data, postedBy } as any);
    }

    async getJobs(query: JobQueryDTO) {
        const { jobs, total } = await jobRepository.getAll(query);
        return {
            jobs,
            meta: { page: query.page, limit: query.limit, total }
        };
    }

    // ADMIN — sees every status
    async getJobsForAdmin(query: AdminJobQueryDTO) {
        const { jobs, total } = await jobRepository.getAllForAdmin(query);
        const counts = await jobRepository.getCountsForAdmin();
        return {
            jobs,
            meta: { page: query.page, limit: query.limit, total },
            counts
        };
    }

    async getJobById(id: string) {
        const job = await jobRepository.getById(id);
        if (!job) {
            throw new HttpException(404, "Job not found");
        }
        return job;
    }

    async updateJob(id: string, data: UpdateJobDTO) {
        const updated = await jobRepository.update(id, data as any);
        if (!updated) {
            throw new HttpException(404, "Job not found");
        }
        return updated;
    }

    async deleteJob(id: string) {
        const deleted = await jobRepository.delete(id);
        if (!deleted) {
            throw new HttpException(404, "Job not found");
        }
        return true;
    }
}
