import { SavedJobModel, ISavedJob } from "../models/saved-job.model";

export interface ISavedJobRepository {
    create(userId: string, jobId: string): Promise<ISavedJob>;
    findOne(userId: string, jobId: string): Promise<ISavedJob | null>;
    findAllByUser(userId: string): Promise<ISavedJob[]>;
    delete(userId: string, jobId: string): Promise<boolean>;
}

export class SavedJobMongoRepository implements ISavedJobRepository {
    async create(userId: string, jobId: string): Promise<ISavedJob> {
        return SavedJobModel.create({ user: userId, job: jobId });
    }

    async findOne(userId: string, jobId: string): Promise<ISavedJob | null> {
        return SavedJobModel.findOne({ user: userId, job: jobId });
    }

    async findAllByUser(userId: string): Promise<ISavedJob[]> {
        return SavedJobModel.find({ user: userId })
            .populate({ path: "job", populate: { path: "companyId", select: "logoUrl name" } })
            .sort({ createdAt: -1 });
    }

    async delete(userId: string, jobId: string): Promise<boolean> {
        const deleted = await SavedJobModel.findOneAndDelete({ user: userId, job: jobId });
        return !!deleted;
    }
}
