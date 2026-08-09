import request from "supertest";
import app from "../../app";
import { createAuthedUser, cleanupHelperUsers } from "../helpers/auth";

describe("Integration Test: Admin Stats Routes", () => {
    let adminToken: string;
    let userToken: string;

    beforeAll(async () => {
        const admin = await createAuthedUser("admin");
        adminToken = admin.token;
        const user = await createAuthedUser("user");
        userToken = user.token;
    });

    afterAll(async () => {
        await cleanupHelperUsers();
    });

    test("GET /api/v1/admin/stats/dashboard should require auth", async () => {
        const res = await request(app).get("/api/v1/admin/stats/dashboard");
        expect(res.statusCode).toBe(401);
    });

    test("GET /api/v1/admin/stats/dashboard should reject a non-admin", async () => {
        const res = await request(app)
            .get("/api/v1/admin/stats/dashboard")
            .set("Authorization", `Bearer ${userToken}`);
        expect(res.statusCode).toBe(403);
    });

    test("GET /api/v1/admin/stats/dashboard should succeed for an admin", async () => {
        const res = await request(app)
            .get("/api/v1/admin/stats/dashboard")
            .set("Authorization", `Bearer ${adminToken}`);
        expect(res.statusCode).toBe(200);
        expect(res.body.data.totals).toHaveProperty("totalUsers");
    });

    test("GET /api/v1/admin/stats/reports should succeed for an admin", async () => {
        const res = await request(app)
            .get("/api/v1/admin/stats/reports")
            .set("Authorization", `Bearer ${adminToken}`);
        expect(res.statusCode).toBe(200);
        expect(res.body.data).toHaveProperty("hiringRate");
    });
});
