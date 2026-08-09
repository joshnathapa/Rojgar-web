import { ApplicationMongoRepository } from "../repositories/application.repository";
import { UpdateApplicationStatusDTO, AdminApplicationQueryDTO } from "../dtos/application.dto";
import { HttpException } from "../exceptions/http-exception";
import { JobMongoRepository } from "../repositories/job.repository";

const applicationRepository = new ApplicationMongoRepository();
const jobRepository = new JobMongoRepository();

export class ApplicationService {
    async applyToJob(userId: string, jobId: string) {
        const job = await jobRepository.getById(jobId);
        if (!job) {
            throw new HttpException(404, "Job not found");
        }
        const existing = await applicationRepository.getByUserAndJob(userId, jobId);
        if (existing) {
            throw new HttpException(400, "You have already applied to this job");
        }
        return applicationRepository.create({ user: userId, job: jobId } as any);
    }

    async getMyApplications(userId: string) {
        const applications = await applicationRepository.getAllByUser(userId);
        const counts = await applicationRepository.countByUserAndStatus(userId);
        const stats = {
            total: applications.length,
            applied: counts["Applied"] || 0,
            interviewing: (counts["Interview"] || 0) + (counts["Shortlisted"] || 0) + (counts["Reviewing"] || 0),
            rejected: counts["Rejected"] || 0,
            offers: (counts["Offer Received"] || 0) + (counts["Hired"] || 0)
        };
        return { applications, stats };
    }

    async updateStatus(id: string, data: UpdateApplicationStatusDTO) {
        const updated = await applicationRepository.update(id, data as any);
        if (!updated) {
            throw new HttpException(404, "Application not found");
        }
        return updated;
    }

    async withdraw(id: string, userId: string) {
        const application = await applicationRepository.getById(id);
        if (!application) {
            throw new HttpException(404, "Application not found");
        }
        if (application.user.toString() !== String(userId)) {
            throw new HttpException(403, "You can only withdraw your own applications");
        }
        await applicationRepository.delete(id);
        return true;
    }

    // ADMIN — every applicant across every job, with stat cards
    async getAllForAdmin(query: AdminApplicationQueryDTO) {
        const { applications, total } = await applicationRepository.getAllForAdmin(query);
        const statusCounts = await applicationRepository.countAllByStatus();
        const totalApplied = Object.values(statusCounts).reduce((a, b) => a + b, 0);
        const hired = statusCounts["Hired"] || 0;
        return {
            applications,
            meta: { page: query.page, limit: query.limit, total },
            stats: {
                totalApplied,
                inReview: statusCounts["Reviewing"] || 0,
                interviews: statusCounts["Interview"] || 0,
                hireRate: totalApplied ? Number(((hired / totalApplied) * 100).toFixed(1)) : 0
            }
        };
    }

    // ADMIN — full applicant + job detail for a single application
    async getByIdForAdmin(id: string) {
        const application = await applicationRepository.getByIdForAdmin(id);
        if (!application) {
            throw new HttpException(404, "Application not found");
        }
        return application;
    }

}
