import request from "supertest";
import app from "../../app";
import { JobModel } from "../../models/job.model";
import { SavedJobModel } from "../../models/saved-job.model";
import { createAuthedUser, cleanupHelperUsers } from "../helpers/auth";

describe("Integration Test: Saved Job Routes", () => {
    let jobId: string;
    let token: string;

    beforeAll(async () => {
        const job = await JobModel.create({
            title: "Integration Saved Job",
            company: "Integration Saved Co",
            location: "Remote",
            type: "Full-time",
            status: "Published",
        });
        jobId = String(job._id);

        const user = await createAuthedUser("user");
        token = user.token;
    });

    afterAll(async () => {
        await JobModel.deleteMany({ company: "Integration Saved Co" });
        await SavedJobModel.deleteMany({ job: jobId });
        await cleanupHelperUsers();
    });

    test("GET /api/v1/saved should require auth", async () => {
        const res = await request(app).get("/api/v1/saved");
        expect(res.statusCode).toBe(401);
    });

    test("POST /api/v1/saved/:jobId should save the job", async () => {
        const res = await request(app)
            .post(`/api/v1/saved/${jobId}`)
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.data.saved).toBe(true);
    });

    test("GET /api/v1/saved should now include the job", async () => {
        const res = await request(app).get("/api/v1/saved").set("Authorization", `Bearer ${token}`);
        expect(res.statusCode).toBe(200);
        expect(res.body.data.length).toBe(1);
    });

    test("POST /api/v1/saved/:jobId should unsave it the second time", async () => {
        const res = await request(app)
            .post(`/api/v1/saved/${jobId}`)
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.data.saved).toBe(false);
    });
});
