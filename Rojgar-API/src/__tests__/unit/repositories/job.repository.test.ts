import { JobMongoRepository } from "../../../repositories/job.repository";
import { JobModel } from "../../../models/job.model";

describe("Unit Test: JobMongoRepository", () => {
    const jobRepository = new JobMongoRepository();

    const jobData: any = {
        title: "Test Engineer",
        company: "Repo Test Co",
        location: "Remote",
        type: "Full-time",
        status: "Published",
    };

    afterAll(async () => {
        await JobModel.deleteMany({ company: jobData.company });
    });

    test("should create a new job", async () => {
        const created = await jobRepository.create(jobData);
        expect(created).toBeDefined();
        expect(created).toHaveProperty("_id");
        expect(created.title).toBe(jobData.title);
        // openPositions/status defaults come from the schema, not from what we passed
        expect(created.openPositions).toBe(1);
    });

    test("public getAll() should only ever return Published jobs", async () => {
        await jobRepository.create({ ...jobData, title: "Draft Role", status: "Draft" });

        const { jobs } = await jobRepository.getAll({
            page: 1,
            limit: 50,
        } as any);

        const draftLeaked = jobs.some((j: any) => j.title === "Draft Role");
        expect(draftLeaked).toBe(false);
    });

    test("getAllForAdmin() should return jobs regardless of status", async () => {
        const { jobs } = await jobRepository.getAllForAdmin({
            company: jobData.company,
            page: 1,
            limit: 50,
        } as any);

        const titles = jobs.map((j: any) => j.title);
        expect(titles).toContain("Test Engineer");
        expect(titles).toContain("Draft Role");
    });
});
