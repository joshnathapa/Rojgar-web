import { JobModel, IJob } from "../models/job.model";
import { ApplicationModel } from "../models/application.model";
import { JobQueryDTO, AdminJobQueryDTO } from "../dtos/job.dto";

export interface IJobRepository {
    create(job: Partial<IJob>): Promise<IJob>;
    getById(id: string): Promise<IJob | null>;
    getAll(query: JobQueryDTO): Promise<{ jobs: IJob[]; total: number }>;
    getAllForAdmin(query: AdminJobQueryDTO): Promise<{ jobs: IJob[]; total: number }>;
    update(id: string, job: Partial<IJob>): Promise<IJob | null>;
    delete(id: string): Promise<boolean>;
    getCountsForAdmin(): Promise<{ active: number; drafts: number; totalApplications: number }>;
}

export class JobMongoRepository implements IJobRepository {
    async create(job: Partial<IJob>): Promise<IJob> {
        const created = await JobModel.create(job);
        return created;
    }

    async getById(id: string): Promise<IJob | null> {
        return JobModel.findById(id).populate("companyId", "logoUrl name");
    }

    // PUBLIC listing — only ever shows Published jobs
    async getAll(query: JobQueryDTO): Promise<{ jobs: IJob[]; total: number }> {
        const filter: Record<string, any> = { status: "Published" };

        if (query.keyword) {
            filter.$or = [
                { title: { $regex: query.keyword, $options: "i" } },
                { company: { $regex: query.keyword, $options: "i" } },
                { skills: { $regex: query.keyword, $options: "i" } }
            ];
        }
        if (query.location) {
            filter.location = { $regex: query.location, $options: "i" };
        }
        if (query.type) {
            filter.type = { $in: query.type.split(",").map((t) => t.trim()) };
        }
        if (query.salaryMin) {
            filter.salaryMax = { $gte: query.salaryMin };
        }

        const skip = (query.page - 1) * query.limit;
        const [jobs, total] = await Promise.all([
            JobModel.find(filter)
                .populate("companyId", "logoUrl name")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(query.limit),
            JobModel.countDocuments(filter)
        ]);
        return { jobs, total };
    }

    // ADMIN listing — sees every status, can filter by status/company
    async getAllForAdmin(query: AdminJobQueryDTO): Promise<{ jobs: IJob[]; total: number }> {
        const filter: Record<string, any> = {};

        if (query.keyword) {
            filter.$or = [
                { title: { $regex: query.keyword, $options: "i" } },
                { company: { $regex: query.keyword, $options: "i" } }
            ];
        }
        if (query.status) {
            filter.status = { $in: query.status.split(",").map((s) => s.trim()) };
        }
        if (query.company) {
            filter.company = query.company;
        }

        const skip = (query.page - 1) * query.limit;
        const [jobs, total] = await Promise.all([
            JobModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(query.limit),
            JobModel.countDocuments(filter)
        ]);
        return { jobs, total };
    }

    async update(id: string, job: Partial<IJob>): Promise<IJob | null> {
        return JobModel.findByIdAndUpdate(id, { $set: job }, { new: true });
    }

    async delete(id: string): Promise<boolean> {
        const deleted = await JobModel.findByIdAndDelete(id);
        return !!deleted;
    }

    async getCountsForAdmin(): Promise<{ active: number; drafts: number; totalApplications: number }> {
        const [active, drafts, totalApplications] = await Promise.all([
            JobModel.countDocuments({ status: "Published" }),
            JobModel.countDocuments({ status: "Draft" }),
            ApplicationModel.countDocuments()
        ]);
        return { active, drafts, totalApplications };
    }
}
