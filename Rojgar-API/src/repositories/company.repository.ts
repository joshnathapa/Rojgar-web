import { CompanyModel, ICompany } from "../models/company.model";
import { CompanyListQueryDTO } from "../dtos/company.dto";

export interface ICompanyRepository {
    create(company: Partial<ICompany>): Promise<ICompany>;
    getById(id: string): Promise<ICompany | null>;
    getAll(query: CompanyListQueryDTO): Promise<{ companies: ICompany[]; total: number }>;
    update(id: string, company: Partial<ICompany>): Promise<ICompany | null>;
    delete(id: string): Promise<boolean>;
    getStatusCounts(): Promise<{ total: number; active: number; pending: number }>;
}

export class CompanyMongoRepository implements ICompanyRepository {
    async create(company: Partial<ICompany>): Promise<ICompany> {
        return CompanyModel.create(company);
    }

    async getById(id: string): Promise<ICompany | null> {
        return CompanyModel.findById(id);
    }

    async getAll(query: CompanyListQueryDTO): Promise<{ companies: ICompany[]; total: number }> {
        const filter: Record<string, any> = {};
        if (query.search) {
            filter.$or = [
                { name: { $regex: query.search, $options: "i" } },
                { industry: { $regex: query.search, $options: "i" } },
                { code: { $regex: query.search, $options: "i" } }
            ];
        }
        if (query.status) {
            filter.status = query.status;
        }
        const skip = (query.page - 1) * query.limit;
        const [companies, total] = await Promise.all([
            CompanyModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(query.limit),
            CompanyModel.countDocuments(filter)
        ]);
        return { companies, total };
    }

    async update(id: string, company: Partial<ICompany>): Promise<ICompany | null> {
        return CompanyModel.findByIdAndUpdate(id, { $set: company }, { new: true });
    }

    async delete(id: string): Promise<boolean> {
        const deleted = await CompanyModel.findByIdAndDelete(id);
        return !!deleted;
    }

    async getStatusCounts(): Promise<{ total: number; active: number; pending: number }> {
        const [total, active, pending] = await Promise.all([
            CompanyModel.countDocuments(),
            CompanyModel.countDocuments({ status: "Active" }),
            CompanyModel.countDocuments({ status: "Pending" })
        ]);
        return { total, active, pending };
    }
}
