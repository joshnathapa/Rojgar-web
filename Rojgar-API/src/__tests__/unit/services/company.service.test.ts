import { CompanyService } from "../../../services/company.service";
import { CompanyModel } from "../../../models/company.model";

describe("Unit Test: CompanyService", () => {
    const companyService = new CompanyService();
    const name = "Service Test Widgets";
    let createdId: string;

    afterAll(async () => {
        await CompanyModel.deleteMany({ name });
    });

    test("createCompany should generate a display code", async () => {
        const company = await companyService.createCompany({
            name,
            industry: "Testing",
            contactEmail: "hr@servicetestwidgets.com",
            status: "Pending",
        } as any);
        createdId = String(company._id);
        expect(company.code).toBeDefined();
    });

    test("getCompanyById should throw for a non-existent company", async () => {
        await expect(companyService.getCompanyById("000000000000000000000000")).rejects.toThrow(
            "Company not found"
        );
    });

    test("updateCompany should change the status", async () => {
        const updated = await companyService.updateCompany(createdId, { status: "Active" } as any);
        expect(updated.status).toBe("Active");
    });

    test("deleteCompany should remove the company", async () => {
        await companyService.deleteCompany(createdId);
        const found = await CompanyModel.findById(createdId);
        expect(found).toBeNull();
    });
});
