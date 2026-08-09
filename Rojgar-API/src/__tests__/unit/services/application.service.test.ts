import { ApplicationService } from "../../../services/application.service";
import { JobModel } from "../../../models/job.model";
import { UserModel } from "../../../models/user.model";
import { ApplicationModel } from "../../../models/application.model";

describe("Unit Test: ApplicationService", () => {
    const applicationService = new ApplicationService();
    let jobId: string;
    let applicantId: string;
    let otherUserId: string;
    let applicationId: string;

    beforeAll(async () => {
        const job = await JobModel.create({
            title: "Applied-To Job",
            company: "App Service Co",
            location: "Remote",
            type: "Full-time",
            status: "Published",
        });
        jobId = String(job._id);

        const applicant = await UserModel.create({
            firstName: "Applicant",
            lastName: "One",
            email: "app-service-applicant@example.com",
            username: "app_service_applicant",
            password: "hashed",
            role: "user",
        });
        applicantId = String(applicant._id);

        const other = await UserModel.create({
            firstName: "Other",
            lastName: "User",
            email: "app-service-other@example.com",
            username: "app_service_other",
            password: "hashed",
            role: "user",
        });
        otherUserId = String(other._id);
    });

    afterAll(async () => {
        await JobModel.deleteMany({ company: "App Service Co" });
        await UserModel.deleteMany({ email: /app-service-/ });
        await ApplicationModel.deleteMany({ job: jobId });
    });

    test("applyToJob should reject applying to a non-existent job", async () => {
        await expect(
            applicationService.applyToJob(applicantId, "000000000000000000000000")
        ).rejects.toThrow("Job not found");
    });

    test("applyToJob should create an application", async () => {
        const application = await applicationService.applyToJob(applicantId, jobId);
        applicationId = String(application._id);
        expect(application.status).toBe("Applied");
    });

    test("applyToJob should reject a duplicate application", async () => {
        await expect(applicationService.applyToJob(applicantId, jobId)).rejects.toThrow(
            "already applied"
        );
    });

    test("getMyApplications should report accurate stats", async () => {
        const { applications, stats } = await applicationService.getMyApplications(applicantId);
        expect(applications.length).toBeGreaterThanOrEqual(1);
        expect(stats.total).toBeGreaterThanOrEqual(1);
    });

    test("withdraw should reject a user who doesn't own the application", async () => {
        await expect(
            applicationService.withdraw(applicationId, otherUserId)
        ).rejects.toThrow("only withdraw your own applications");
    });

    test("withdraw should succeed for the owning applicant", async () => {
        const result = await applicationService.withdraw(applicationId, applicantId);
        expect(result).toBe(true);
        const found = await ApplicationModel.findById(applicationId);
        expect(found).toBeNull();
    });
});
