import { SavedJobMongoRepository } from "../repositories/saved-job.repository";
import { JobMongoRepository } from "../repositories/job.repository";
import { HttpException } from "../exceptions/http-exception";

const savedJobRepository = new SavedJobMongoRepository();
const jobRepository = new JobMongoRepository();

export class SavedJobService {
    // returns { saved: true } if it just saved it, { saved: false } if it just removed it
    async toggle(userId: string, jobId: string) {
        const job = await jobRepository.getById(jobId);
        if (!job) {
            throw new HttpException(404, "Job not found");
        }
        const existing = await savedJobRepository.findOne(userId, jobId);
        if (existing) {
            await savedJobRepository.delete(userId, jobId);
            return { saved: false };
        }
        await savedJobRepository.create(userId, jobId);
        return { saved: true };
    }

    async getMine(userId: string) {
        return savedJobRepository.findAllByUser(userId);
    }
}
