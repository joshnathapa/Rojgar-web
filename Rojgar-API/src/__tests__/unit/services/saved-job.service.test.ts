import { SavedJobService } from "../../../services/saved-job.service";
import { JobModel } from "../../../models/job.model";
import { SavedJobModel } from "../../../models/saved-job.model";

describe("Unit Test: SavedJobService", () => {
    const savedJobService = new SavedJobService();
    const userId = "000000000000000000000099";
    let jobId: string;

    beforeAll(async () => {
        const job = await JobModel.create({
            title: "Saveable Job",
            company: "Saved Job Service Co",
            location: "Remote",
            type: "Full-time",
            status: "Published",
        });
        jobId = String(job._id);
    });

    afterAll(async () => {
        await JobModel.deleteMany({ company: "Saved Job Service Co" });
        await SavedJobModel.deleteMany({ user: userId });
    });

    test("toggle should reject saving a non-existent job", async () => {
        await expect(
            savedJobService.toggle(userId, "000000000000000000000000")
        ).rejects.toThrow("Job not found");
    });

    test("toggle should save the job the first time", async () => {
        const result = await savedJobService.toggle(userId, jobId);
        expect(result.saved).toBe(true);
    });

    test("getMine should include the saved job", async () => {
        const saved = await savedJobService.getMine(userId);
        expect(saved.length).toBe(1);
    });

    test("toggle should unsave the job the second time", async () => {
        const result = await savedJobService.toggle(userId, jobId);
        expect(result.saved).toBe(false);
    });

    test("getMine should be empty after unsaving", async () => {
        const saved = await savedJobService.getMine(userId);
        expect(saved.length).toBe(0);
    });
});
