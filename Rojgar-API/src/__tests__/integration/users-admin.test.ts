import request from "supertest";
import app from "../../app";
import { createAuthedUser, cleanupHelperUsers } from "../helpers/auth";

describe("Integration Test: Admin User Management Routes", () => {
    let userToken: string;
    let adminToken: string;

    beforeAll(async () => {
        const user = await createAuthedUser("user");
        userToken = user.token;
        const admin = await createAuthedUser("admin");
        adminToken = admin.token;
    });

    afterAll(async () => {
        await cleanupHelperUsers();
    });

    test("GET /api/v1/users should require auth", async () => {
        const res = await request(app).get("/api/v1/users");
        expect(res.statusCode).toBe(401);
    });

    test("GET /api/v1/users should reject a non-admin", async () => {
        const res = await request(app)
            .get("/api/v1/users")
            .set("Authorization", `Bearer ${userToken}`);
        expect(res.statusCode).toBe(403);
    });

    test("GET /api/v1/users should succeed for an admin and exclude other admins", async () => {
        const res = await request(app)
            .get("/api/v1/users")
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.statusCode).toBe(200);
        const roles = res.body.data.users.map((u: any) => u.role);
        expect(roles).not.toContain("admin");
    });

    test("PATCH /api/v1/users/:id/status should reject a non-admin", async () => {
        const res = await request(app)
            .patch(`/api/v1/users/000000000000000000000000/status`)
            .set("Authorization", `Bearer ${userToken}`)
            .send({ status: "suspended" });
        expect(res.statusCode).toBe(403);
    });
});
