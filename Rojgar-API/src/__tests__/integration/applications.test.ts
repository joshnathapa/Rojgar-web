import request from "supertest";
import app from "../../app";
import { JobModel } from "../../models/job.model";
import { ApplicationModel } from "../../models/application.model";
import { createAuthedUser, cleanupHelperUsers } from "../helpers/auth";

describe("Integration Test: Application Routes", () => {
    let jobId: string;
    let userToken: string;
    let adminToken: string;

    beforeAll(async () => {
        const job = await JobModel.create({
            title: "Integration Applied Job",
            company: "Integration App Co",
            location: "Remote",
            type: "Full-time",
            status: "Published",
        });
        jobId = String(job._id);

        const applicant = await createAuthedUser("user");
        userToken = applicant.token;

        const admin = await createAuthedUser("admin");
        adminToken = admin.token;
    });

    afterAll(async () => {
        await JobModel.deleteMany({ company: "Integration App Co" });
        await ApplicationModel.deleteMany({ job: jobId });
        await cleanupHelperUsers();
    });

    test("POST /api/v1/applications should require auth", async () => {
        const res = await request(app).post("/api/v1/applications").send({ job: jobId });
        expect(res.statusCode).toBe(401);
    });

    test("POST /api/v1/applications should apply as an authenticated user", async () => {
        const res = await request(app)
            .post("/api/v1/applications")
            .set("Authorization", `Bearer ${userToken}`)
            .send({ job: jobId });

        expect(res.statusCode).toBe(201);
        expect(res.body.data.status).toBe("Applied");
    });

    test("POST /api/v1/applications should reject a duplicate application", async () => {
        const res = await request(app)
            .post("/api/v1/applications")
            .set("Authorization", `Bearer ${userToken}`)
            .send({ job: jobId });

        expect(res.statusCode).toBe(400);
    });

    test("GET /api/v1/applications should return my applications", async () => {
        const res = await request(app)
            .get("/api/v1/applications")
            .set("Authorization", `Bearer ${userToken}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.data.stats.total).toBeGreaterThanOrEqual(1);
    });

    test("GET /api/v1/applications/admin/all should reject a non-admin", async () => {
        const res = await request(app)
            .get("/api/v1/applications/admin/all")
            .set("Authorization", `Bearer ${userToken}`);

        expect(res.statusCode).toBe(403);
    });

    test("GET /api/v1/applications/admin/all should succeed for an admin", async () => {
        const res = await request(app)
            .get("/api/v1/applications/admin/all")
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.data).toHaveProperty("stats");
    });
});
