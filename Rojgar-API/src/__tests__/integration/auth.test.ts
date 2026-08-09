import request from "supertest";
import app from "../../app";
import { UserModel } from "../../models/user.model";

describe("Integration Test: Auth Routes", () => {
    const testEmail = "integration-auth@example.com";

    beforeAll(async () => {
        await UserModel.deleteMany({ email: testEmail });
    });

    afterAll(async () => {
        await UserModel.deleteMany({ email: testEmail });
    });

    describe("POST /api/v1/auth/register", () => {
        test("should reject an incomplete payload", async () => {
            const res = await request(app)
                .post("/api/v1/auth/register")
                .send({ firstName: "Mero", lastName: "Naam" });

            expect(res.statusCode).toBe(400);
            expect(res.body.success).toBe(false);
        });

        test("should register a valid new user", async () => {
            const res = await request(app).post("/api/v1/auth/register").send({
                firstName: "Integration",
                lastName: "Tester",
                email: testEmail,
                username: "integration_tester",
                password: "password123",
            });

            expect(res.statusCode).toBe(201);
            expect(res.body.success).toBe(true);
            expect(res.body.data).toHaveProperty("_id");
            // password hash must never be sent back to the client
            expect(res.body.data.password).toBeUndefined();
        });

        test("should reject a duplicate email", async () => {
            const res = await request(app).post("/api/v1/auth/register").send({
                firstName: "Integration",
                lastName: "Tester",
                email: testEmail,
                username: "integration_tester_2",
                password: "password123",
            });

            expect(res.statusCode).toBe(400);
            expect(res.body.success).toBe(false);
        });
    });

    describe("POST /api/v1/auth/login", () => {
        test("should reject the wrong password", async () => {
            const res = await request(app).post("/api/v1/auth/login").send({
                email: testEmail,
                password: "totally-wrong-password",
            });

            expect(res.statusCode).toBe(400);
            expect(res.body.success).toBe(false);
        });

        test("should log in with the correct credentials", async () => {
            const res = await request(app).post("/api/v1/auth/login").send({
                email: testEmail,
                password: "password123",
            });

            expect(res.statusCode).toBe(200);
            expect(res.body.success).toBe(true);
            expect(res.body.data).toHaveProperty("token");
            expect(res.body.data.user.password).toBeUndefined();
        });
    });
});
