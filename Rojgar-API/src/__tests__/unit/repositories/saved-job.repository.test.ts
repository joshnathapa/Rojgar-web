import { SavedJobMongoRepository } from "../../../repositories/saved-job.repository";
import { JobModel } from "../../../models/job.model";

describe("Unit Test: SavedJobMongoRepository", () => {
    const savedJobRepository = new SavedJobMongoRepository();
    const userId = "000000000000000000000077";
    let jobId: string;

    beforeAll(async () => {
        const job = await JobModel.create({
            title: "Repo Saved Job",
            company: "Repo Saved Co",
            location: "Remote",
            type: "Full-time",
            status: "Published",
        });
        jobId = String(job._id);
    });

    afterAll(async () => {
        await JobModel.deleteMany({ company: "Repo Saved Co" });
    });

    test("create should save a job for a user", async () => {
        const saved = await savedJobRepository.create(userId, jobId);
        expect(saved).toHaveProperty("_id");
    });

    test("findOne should find the saved record", async () => {
        const found = await savedJobRepository.findOne(userId, jobId);
        expect(found).not.toBeNull();
    });

    test("findAllByUser should list the saved job, populated", async () => {
        const all = await savedJobRepository.findAllByUser(userId);
        expect(all.length).toBe(1);
        expect((all[0] as any).job.title).toBe("Repo Saved Job");
    });

    test("delete should remove the saved record", async () => {
        await savedJobRepository.delete(userId, jobId);
        const found = await savedJobRepository.findOne(userId, jobId);
        expect(found).toBeNull();
    });
});
