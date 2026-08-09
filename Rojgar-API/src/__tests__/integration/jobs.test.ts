import request from "supertest";
import app from "../../app";
import { JobModel } from "../../models/job.model";
import { createAuthedUser, cleanupHelperUsers } from "../helpers/auth";

describe("Integration Test: Job Routes", () => {
    const jobCompany = "Integration Test Co";
    let adminToken: string;
    let userToken: string;

    beforeAll(async () => {
        await JobModel.deleteMany({ company: jobCompany });
        await JobModel.create({
            title: "Public Listing Job",
            company: jobCompany,
            location: "Remote",
            type: "Full-time",
            status: "Published",
        });
        await JobModel.create({
            title: "Hidden Draft Job",
            company: jobCompany,
            location: "Remote",
            type: "Full-time",
            status: "Draft",
        });

        const admin = await createAuthedUser("admin");
        adminToken = admin.token;
        const user = await createAuthedUser("user");
        userToken = user.token;
    });

    afterAll(async () => {
        await JobModel.deleteMany({ company: jobCompany });
        await cleanupHelperUsers();
    });

    describe("GET /api/v1/jobs", () => {
        test("should list only Published jobs, with no auth required", async () => {
            const res = await request(app).get("/api/v1/jobs").query({ keyword: jobCompany });

            expect(res.statusCode).toBe(200);
            expect(res.body.success).toBe(true);
            const titles = res.body.data.map((j: any) => j.title);
            expect(titles).toContain("Public Listing Job");
            expect(titles).not.toContain("Hidden Draft Job");
        });
    });

    describe("POST /api/v1/jobs", () => {
        test("should reject creating a job with no auth token", async () => {
            const res = await request(app).post("/api/v1/jobs").send({
                title: "Should Not Be Created",
                company: jobCompany,
                location: "Remote",
                type: "Full-time",
            });

            expect(res.statusCode).toBe(401);
            expect(res.body.success).toBe(false);
        });
    });

    describe("GET /api/v1/jobs/admin/all", () => {
        test("should reject listing admin jobs with no auth token", async () => {
            const res = await request(app).get("/api/v1/jobs/admin/all");

            expect(res.statusCode).toBe(401);
            expect(res.body.success).toBe(false);
        });

        test("should reject a non-admin user", async () => {
            const res = await request(app)
                .get("/api/v1/jobs/admin/all")
                .set("Authorization", `Bearer ${userToken}`);
            expect(res.statusCode).toBe(403);
        });

        test("should succeed for an admin and include Draft jobs", async () => {
            const res = await request(app)
                .get("/api/v1/jobs/admin/all")
                .query({ company: jobCompany })
                .set("Authorization", `Bearer ${adminToken}`);

            expect(res.statusCode).toBe(200);
            const titles = res.body.data.jobs.map((j: any) => j.title);
            expect(titles).toContain("Hidden Draft Job");
        });
    });

    describe("Admin job lifecycle", () => {
        let createdJobId: string;

        test("an admin should be able to create a job", async () => {
            const res = await request(app)
                .post("/api/v1/jobs")
                .set("Authorization", `Bearer ${adminToken}`)
                .send({
                    title: "Newly Created Job",
                    company: jobCompany,
                    location: "Remote",
                    type: "Full-time",
                });

            expect(res.statusCode).toBe(201);
            createdJobId = res.body.data._id;
        });

        test("an admin should be able to update that job", async () => {
            const res = await request(app)
                .put(`/api/v1/jobs/${createdJobId}`)
                .set("Authorization", `Bearer ${adminToken}`)
                .send({ status: "Published" });

            expect(res.statusCode).toBe(200);
            expect(res.body.data.status).toBe("Published");
        });

        test("the updated job should now appear in the public listing", async () => {
            const res = await request(app).get("/api/v1/jobs").query({ keyword: jobCompany });
            const titles = res.body.data.map((j: any) => j.title);
            expect(titles).toContain("Newly Created Job");
        });

        test("an admin should be able to delete that job", async () => {
            const res = await request(app)
                .delete(`/api/v1/jobs/${createdJobId}`)
                .set("Authorization", `Bearer ${adminToken}`);

            expect(res.statusCode).toBe(200);
        });
    });
});
