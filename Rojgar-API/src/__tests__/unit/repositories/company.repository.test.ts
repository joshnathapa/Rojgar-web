import { CompanyMongoRepository } from "../../../repositories/company.repository";
import { CompanyModel } from "../../../models/company.model";

describe("Unit Test: CompanyMongoRepository", () => {
    const companyRepository = new CompanyMongoRepository();

    const companyData: any = {
        name: "Repo Test Widgets",
        industry: "Manufacturing",
        contactEmail: "hr@repotestwidgets.com",
        status: "Pending",
    };

    afterAll(async () => {
        await CompanyModel.deleteMany({ name: companyData.name });
    });

    test("should create a company and auto-generate a display code", async () => {
        const created = await companyRepository.create(companyData);
        expect(created).toBeDefined();
        expect(created).toHaveProperty("_id");
        expect(created.code).toBeDefined();
        // e.g. "RT-1234" — two letters from the name, a dash, four digits
        expect(created.code).toMatch(/^[A-Z]{1,2}-\d{4}$/);
    });

    test("should not overwrite a code that's already set", async () => {
        const created = await companyRepository.create({
            ...companyData,
            name: "Repo Test Widgets Two",
            code: "MANUAL-1",
        });
        expect(created.code).toBe("MANUAL-1");
        await CompanyModel.deleteMany({ name: "Repo Test Widgets Two" });
    });

    test("getAll() should filter by status", async () => {
        const { companies } = await companyRepository.getAll({
            status: "Pending",
            page: 1,
            limit: 50,
        } as any);
        const found = companies.find((c: any) => c.name === companyData.name);
        expect(found).toBeDefined();
    });
});
