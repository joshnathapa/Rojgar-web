import { JobService } from "../../../services/job.service";
import { JobModel } from "../../../models/job.model";

describe("Unit Test: JobService", () => {
    const jobService = new JobService();
    const company = "Service Test Co";
    let createdJobId: string;

    afterAll(async () => {
        await JobModel.deleteMany({ company });
    });

    test("createJob should attach the postedBy id", async () => {
        const job = await jobService.createJob(
            {
                title: "Service Job",
                company,
                location: "Remote",
                type: "Full-time",
            } as any,
            "000000000000000000000001"
        );
        createdJobId = String(job._id);
        expect(String(job.postedBy)).toBe("000000000000000000000001");
    });

    test("getJobs should only return Published jobs", async () => {
        await jobService.createJob(
            { title: "Draft Service Job", company, location: "Remote", type: "Full-time", status: "Draft" } as any,
            "000000000000000000000001"
        );

        const { jobs } = await jobService.getJobs({ page: 1, limit: 50 } as any);
        const titles = jobs.map((j: any) => j.title);
        expect(titles).not.toContain("Draft Service Job");
    });

    test("getJobsForAdmin should return status counts", async () => {
        const result = await jobService.getJobsForAdmin({ company, page: 1, limit: 50 } as any);
        expect(result.counts).toHaveProperty("active");
        expect(result.counts).toHaveProperty("drafts");
        expect(result.counts).toHaveProperty("totalApplications");
    });

    test("getJobById should throw for a non-existent job", async () => {
        await expect(jobService.getJobById("000000000000000000000000")).rejects.toThrow(
            "Job not found"
        );
    });

    test("updateJob should change the requested fields", async () => {
        const updated = await jobService.updateJob(createdJobId, { title: "Updated Title" } as any);
        expect(updated.title).toBe("Updated Title");
    });

    test("deleteJob should remove the job", async () => {
        await jobService.deleteJob(createdJobId);
        const found = await JobModel.findById(createdJobId);
        expect(found).toBeNull();
    });

    test("deleteJob should throw for an already-deleted job", async () => {
        await expect(jobService.deleteJob(createdJobId)).rejects.toThrow("Job not found");
    });
});
