import { ApplicationMongoRepository } from "../../../repositories/application.repository";
import { JobModel } from "../../../models/job.model";
import { ApplicationModel } from "../../../models/application.model";

describe("Unit Test: ApplicationMongoRepository", () => {
    const applicationRepository = new ApplicationMongoRepository();
    const userId = "000000000000000000000042";
    let jobAId: string;
    let jobBId: string;

    beforeAll(async () => {
        const jobA = await JobModel.create({
            title: "Repo Test Role A",
            company: "Repo App Co A",
            location: "Remote",
            type: "Full-time",
            status: "Published",
        });
        jobAId = String(jobA._id);

        const jobB = await JobModel.create({
            title: "Repo Test Role B",
            company: "Repo App Co B",
            location: "Remote",
            type: "Full-time",
            status: "Published",
        });
        jobBId = String(jobB._id);

        await applicationRepository.create({ user: userId, job: jobAId, status: "Applied" } as any);
        await applicationRepository.create({ user: userId, job: jobBId, status: "Hired" } as any);
    });

    afterAll(async () => {
        await JobModel.deleteMany({ company: { $in: ["Repo App Co A", "Repo App Co B"] } });
        await ApplicationModel.deleteMany({ user: userId });
    });

    test("getByUserAndJob should find an existing application", async () => {
        const found = await applicationRepository.getByUserAndJob(userId, jobAId);
        expect(found).not.toBeNull();
    });

    test("getByUserAndJob should return null when there's no match", async () => {
        const found = await applicationRepository.getByUserAndJob(userId, "000000000000000000000000");
        expect(found).toBeNull();
    });

    test("countByUserAndStatus should tally statuses correctly", async () => {
        const counts = await applicationRepository.countByUserAndStatus(userId);
        expect(counts["Applied"]).toBe(1);
        expect(counts["Hired"]).toBe(1);
    });

    test("getAllForAdmin should filter by exact company", async () => {
        const { applications } = await applicationRepository.getAllForAdmin({
            company: "Repo App Co A",
            page: 1,
            limit: 50,
        } as any);
        expect(applications.length).toBe(1);
    });

    test("getAllForAdmin should filter by exact job title", async () => {
        const { applications } = await applicationRepository.getAllForAdmin({
            jobTitle: "Repo Test Role B",
            page: 1,
            limit: 50,
        } as any);
        expect(applications.length).toBe(1);
    });

    test("getAllForAdmin should filter by status", async () => {
        const { applications } = await applicationRepository.getAllForAdmin({
            status: "Hired",
            page: 1,
            limit: 50,
        } as any);
        const jobIds = applications.map((a: any) => String(a.job?._id || a.job));
        expect(jobIds).toContain(jobBId);
    });

    test("countAllByStatus should include our seeded statuses", async () => {
        const counts = await applicationRepository.countAllByStatus();
        expect(counts["Applied"]).toBeGreaterThanOrEqual(1);
        expect(counts["Hired"]).toBeGreaterThanOrEqual(1);
    });

    test("delete should remove an application", async () => {
        const app = await applicationRepository.getByUserAndJob(userId, jobAId);
        await applicationRepository.delete(String(app!._id));
        const found = await applicationRepository.getByUserAndJob(userId, jobAId);
        expect(found).toBeNull();
    });
});
