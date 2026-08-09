import { UserModel, IUser } from "../models/user.model";

export type UserListQuery = {
    search?: string;
    status?: string; // "active" | "suspended"
    page: number;
    limit: number;
};

export interface IUserRepository {
    getUserByEmail(email: string): Promise<IUser | null>;
    getUserByUsername(username: string): Promise<IUser | null>;
    getUserByPhoneNumber(phoneNumber: string): Promise<IUser | null>;
    // 5 common mandatory methods for a repository
    createUser(user: Partial<IUser>): Promise<IUser>;
    getUserById(id: string): Promise<IUser | null>;
    getAll(): Promise<IUser[]>;
    update(id: string, user: Partial<IUser>): Promise<IUser | null>;
    delete(id: string): Promise<boolean>;
    getAllPaginated(query: UserListQuery): Promise<{ users: IUser[]; total: number }>;
    getStatusCounts(): Promise<{ total: number; active: number; suspended: number }>;
}
export class UserMongoRepository implements IUserRepository {  
    async getUserById(id: string): Promise<IUser | null> {
        const found = await UserModel.findOne({ _id: id });
        return found;
    }
    async getUserByEmail(email: string): Promise<IUser | null> {
        const found = await UserModel.findOne({ email });
        return found;
    }
    async getUserByUsername(username: string): Promise<IUser | null> {
        const found = await UserModel.findOne({ username });
        return found;
    }
    async getUserByPhoneNumber(phoneNumber: string): Promise<IUser | null> {
        const found = await UserModel.findOne({ phoneNumber });
        return found;
    }
    async createUser(user: Partial<IUser>): Promise<IUser> {
        const created = await UserModel.create(user);
        return created;
    }
    async getAll(): Promise<IUser[]> {
        const found = await UserModel.find();
        return found;
    }
    async update(id: string, user: Partial<IUser>): Promise<IUser | null> {
        const updated = await UserModel.findByIdAndUpdate(id, { $set: user }, { new: true });
        return updated;
    }
    async delete(id: string): Promise<boolean> {
        const deleted = await UserModel.findByIdAndDelete(id);
        return !!deleted;
    }

    async getAllPaginated(query: UserListQuery): Promise<{ users: IUser[]; total: number }> {
        const filter: Record<string, any> = { role: "user" }; // this directory is job seekers only, not admins
        if (query.search) {
            filter.$or = [
                { firstName: { $regex: query.search, $options: "i" } },
                { lastName: { $regex: query.search, $options: "i" } },
                { email: { $regex: query.search, $options: "i" } },
                { username: { $regex: query.search, $options: "i" } }
            ];
        }
        if (query.status) {
            filter.status = query.status;
        }
        const skip = (query.page - 1) * query.limit;
        const [users, total] = await Promise.all([
            UserModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(query.limit),
            UserModel.countDocuments(filter)
        ]);
        return { users, total };
    }

    async getStatusCounts(): Promise<{ total: number; active: number; suspended: number }> {
        const [total, active, suspended] = await Promise.all([
            UserModel.countDocuments({ role: "user" }),
            UserModel.countDocuments({ role: "user", status: "active" }),
            UserModel.countDocuments({ role: "user", status: "suspended" })
        ]);
        return { total, active, suspended };
    }
}