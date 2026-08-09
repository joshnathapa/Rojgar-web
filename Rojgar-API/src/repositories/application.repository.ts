import mongoose from "mongoose";
import { ApplicationModel, IApplication } from "../models/application.model";

export type AdminApplicationQuery = {
    search?: string;
    status?: string;
    company?: string;
    jobTitle?: string;
    page: number;
    limit: number;
};

export interface IApplicationRepository {
    create(app: Partial<IApplication>): Promise<IApplication>;
    getById(id: string): Promise<IApplication | null>;
    getByIdForAdmin(id: string): Promise<IApplication | null>;
    getByUserAndJob(userId: string, jobId: string): Promise<IApplication | null>;
    getAllByUser(userId: string): Promise<IApplication[]>;
    update(id: string, data: Partial<IApplication>): Promise<IApplication | null>;
    delete(id: string): Promise<boolean>;
    countByUserAndStatus(userId: string): Promise<Record<string, number>>;
    getAllForAdmin(query: AdminApplicationQuery): Promise<{ applications: IApplication[]; total: number }>;
    countAllByStatus(): Promise<Record<string, number>>;
    countBySource(): Promise<Record<string, number>>;
    countByMonth(months: number): Promise<{ month: string; count: number }[]>;
    topHiringCompanies(limit: number): Promise<{ company: string; hires: number }[]>;
}

export class ApplicationMongoRepository implements IApplicationRepository {
    async create(app: Partial<IApplication>): Promise<IApplication> {
        return ApplicationModel.create(app);
    }

    async getById(id: string): Promise<IApplication | null> {
        return ApplicationModel.findById(id).populate("job");
    }

    async getByIdForAdmin(id: string): Promise<IApplication | null> {
        return ApplicationModel.findById(id)
            .populate("user", "-password")
            .populate("job");
    }

    async getByUserAndJob(userId: string, jobId: string): Promise<IApplication | null> {
        return ApplicationModel.findOne({ user: userId, job: jobId });
    }

    async getAllByUser(userId: string): Promise<IApplication[]> {
        return ApplicationModel.find({ user: userId })
            .populate({ path: "job", populate: { path: "companyId", select: "logoUrl name" } })
            .sort({ createdAt: -1 });
    }

    async update(id: string, data: Partial<IApplication>): Promise<IApplication | null> {
        return ApplicationModel.findByIdAndUpdate(id, { $set: data }, { new: true }).populate("job");
    }

    async delete(id: string): Promise<boolean> {
        const deleted = await ApplicationModel.findByIdAndDelete(id);
        return !!deleted;
    }

    async countByUserAndStatus(userId: string): Promise<Record<string, number>> {
        const results = await ApplicationModel.aggregate([
            { $match: { user: new mongoose.Types.ObjectId(userId) } },
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);
        return results.reduce((acc: Record<string, number>, r: any) => {
            acc[r._id] = r.count;
            return acc;
        }, {});
    }

    // ADMIN — every applicant, across every job, populated with user + job
    async getAllForAdmin(
        query: AdminApplicationQuery
    ): Promise<{ applications: IApplication[]; total: number }> {
        const filter: Record<string, any> = {};
        if (query.status) {
            filter.status = { $in: query.status.split(",").map((s) => s.trim()) };
        }

        const skip = (query.page - 1) * query.limit;
        let dbQuery = ApplicationModel.find(filter)
            .populate("user", "firstName lastName email phoneNumber imageUrl resume")
            .populate("job", "title company")
            .sort({ createdAt: -1 });

        // simple in-memory search/company/jobTitle filter across populated applicant/job —
        // acceptable at this scale; move to a $lookup aggregation if the collection grows large
        if (query.search || query.company || query.jobTitle) {
            const all = await dbQuery;
            const term = query.search?.toLowerCase();
            const filtered = all.filter((app: any) => {
                const name = `${app.user?.firstName || ""} ${app.user?.lastName || ""}`.toLowerCase();
                const jobTitle = app.job?.title || "";
                const company = app.job?.company || "";
                const matchesSearch =
                    !term ||
                    name.includes(term) ||
                    jobTitle.toLowerCase().includes(term) ||
                    company.toLowerCase().includes(term);
                const matchesCompany = !query.company || company === query.company;
                const matchesJobTitle = !query.jobTitle || jobTitle === query.jobTitle;
                return matchesSearch && matchesCompany && matchesJobTitle;
            });
            return {
                applications: filtered.slice(skip, skip + query.limit),
                total: filtered.length
            };
        }

        const [applications, total] = await Promise.all([
            dbQuery.skip(skip).limit(query.limit),
            ApplicationModel.countDocuments(filter)
        ]);
        return { applications, total };
    }

    async countAllByStatus(): Promise<Record<string, number>> {
        const results = await ApplicationModel.aggregate([
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);
        return results.reduce((acc: Record<string, number>, r: any) => {
            acc[r._id] = r.count;
            return acc;
        }, {});
    }

    async countBySource(): Promise<Record<string, number>> {
        const results = await ApplicationModel.aggregate([
            { $group: { _id: "$source", count: { $sum: 1 } } }
        ]);
        return results.reduce((acc: Record<string, number>, r: any) => {
            acc[r._id] = r.count;
            return acc;
        }, {});
    }

    async countByMonth(months: number): Promise<{ month: string; count: number }[]> {
        const since = new Date();
        since.setMonth(since.getMonth() - (months - 1));
        since.setDate(1);
        since.setHours(0, 0, 0, 0);

        const results = await ApplicationModel.aggregate([
            { $match: { createdAt: { $gte: since } } },
            {
                $group: {
                    _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]);

        return results.map((r: any) => ({
            month: `${r._id.year}-${String(r._id.month).padStart(2, "0")}`,
            count: r.count
        }));
    }

    async topHiringCompanies(limit: number): Promise<{ company: string; hires: number }[]> {
        const results = await ApplicationModel.aggregate([
            { $match: { status: "Hired" } },
            {
                $lookup: {
                    from: "jobs",
                    localField: "job",
                    foreignField: "_id",
                    as: "jobDoc"
                }
            },
            { $unwind: "$jobDoc" },
            { $group: { _id: "$jobDoc.company", hires: { $sum: 1 } } },
            { $sort: { hires: -1 } },
            { $limit: limit }
        ]);
        return results.map((r: any) => ({ company: r._id, hires: r.hires }));
    }
}
