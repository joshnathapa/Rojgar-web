import request from "supertest";
import app from "../../app";
import { CompanyModel } from "../../models/company.model";
import { createAuthedUser, cleanupHelperUsers } from "../helpers/auth";

describe("Integration Test: Company Routes", () => {
    let adminToken: string;
    let userToken: string;
    const companyName = "Integration Test Widgets";

    beforeAll(async () => {
        const admin = await createAuthedUser("admin");
        adminToken = admin.token;
        const user = await createAuthedUser("user");
        userToken = user.token;
    });

    afterAll(async () => {
        await CompanyModel.deleteMany({ name: companyName });
        await cleanupHelperUsers();
    });

    test("GET /api/v1/companies should require auth", async () => {
        const res = await request(app).get("/api/v1/companies");
        expect(res.statusCode).toBe(401);
        expect(res.body.success).toBe(false);
    });

    test("POST /api/v1/companies should require auth", async () => {
        const res = await request(app).post("/api/v1/companies").send({
            name: "Should Not Be Created",
            industry: "Testing",
            contactEmail: "nope@example.com",
        });
        expect(res.statusCode).toBe(401);
        expect(res.body.success).toBe(false);
    });

    test("POST /api/v1/companies should reject a non-admin", async () => {
        const res = await request(app)
            .post("/api/v1/companies")
            .set("Authorization", `Bearer ${userToken}`)
            .send({
                name: "Should Not Be Created Either",
                industry: "Testing",
                contactEmail: "nope2@example.com",
            });
        expect(res.statusCode).toBe(403);
    });

    let createdId: string;

    test("an admin should be able to create a company", async () => {
        const res = await request(app)
            .post("/api/v1/companies")
            .set("Authorization", `Bearer ${adminToken}`)
            .send({
                name: companyName,
                industry: "Manufacturing",
                contactEmail: "hr@integrationtestwidgets.com",
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.data.code).toBeDefined();
        createdId = res.body.data._id;
    });

    test("an admin should be able to list companies including the new one", async () => {
        const res = await request(app)
            .get("/api/v1/companies")
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.statusCode).toBe(200);
        const names = res.body.data.companies.map((c: any) => c.name);
        expect(names).toContain(companyName);
    });

    test("an admin should be able to update the company's status", async () => {
        const res = await request(app)
            .put(`/api/v1/companies/${createdId}`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send({ status: "Active" });

        expect(res.statusCode).toBe(200);
        expect(res.body.data.status).toBe("Active");
    });

    test("an admin should be able to delete the company", async () => {
        const res = await request(app)
            .delete(`/api/v1/companies/${createdId}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(res.statusCode).toBe(200);
    });
});
