import { CompanyMongoRepository } from "../repositories/company.repository";
import { CreateCompanyDTO, UpdateCompanyDTO, CompanyListQueryDTO } from "../dtos/company.dto";
import { HttpException } from "../exceptions/http-exception";

const companyRepository = new CompanyMongoRepository();

export class CompanyService {
    async createCompany(data: CreateCompanyDTO) {
        try {
            return await companyRepository.create(data as any);
        } catch (error: any) {
            if (error?.code === 11000) {
                const duplicateField = error.keyPattern ? Object.keys(error.keyPattern)[0] : "Value";
                throw new HttpException(400, `${duplicateField} already exists`);
            }
            throw error;
        }
    }

    async getCompanies(query: CompanyListQueryDTO) {
        const { companies, total } = await companyRepository.getAll(query);
        const counts = await companyRepository.getStatusCounts();
        return {
            companies,
            meta: { page: query.page, limit: query.limit, total },
            counts
        };
    }

    async getCompanyById(id: string) {
        const company = await companyRepository.getById(id);
        if (!company) {
            throw new HttpException(404, "Company not found");
        }
        return company;
    }

    async updateCompany(id: string, data: UpdateCompanyDTO) {
        const updated = await companyRepository.update(id, data as any);
        if (!updated) {
            throw new HttpException(404, "Company not found");
        }
        return updated;
    }

    async deleteCompany(id: string) {
        const deleted = await companyRepository.delete(id);
        if (!deleted) {
            throw new HttpException(404, "Company not found");
        }
        return true;
    }
}
