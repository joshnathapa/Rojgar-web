import { UserMongoRepository, UserListQuery } from "../repositories/user.repository";
import { CreateUserDTO, LoginUserDTO, UpdateUserDTO, UpdateResumeDTO, AdminCreateUserDTO, UpdateUserStatusDTO, ForgotPasswordDTO, ResetPasswordDTO } from "../dtos/user.dto";
import { IUser } from "../models/user.model";
import { HttpException } from "../exceptions/http-exception";
import bycryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { SECRET_KEY, CLIENT_URL } from "../configs/constant";
import { sendEmail } from "../configs/email";

const userRepository = new UserMongoRepository();

export class UserService {
    async createUser(userData: CreateUserDTO): Promise<IUser> {
        // validation
        const existingEmail = await userRepository.getUserByEmail(userData.email);
        if (existingEmail) {
            throw new HttpException(400, "Email already exists");
        }
        const existingUsername = await userRepository.getUserByUsername(userData.username);
        if (existingUsername) {
            throw new HttpException(400, "Username already exists");
        }
        if (userData.phoneNumber) {
            const existingPhone = await userRepository.getUserByPhoneNumber(userData.phoneNumber);
            if (existingPhone) {
                throw new HttpException(400, "Phone number already exists");
            }
        }
        // hash password
        const hashedPassword = await bycryptjs.hash(userData.password, 10);
        userData.password = hashedPassword;

        // bootstrap: whichever email is configured as ADMIN_EMAIL becomes an admin on signup
        const isConfiguredAdmin =
            !!process.env.ADMIN_EMAIL &&
            userData.email.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase();
        const payload = isConfiguredAdmin ? { ...userData, role: "admin" as const } : userData;

        try {
            const user = await userRepository.createUser(payload);
            return user;
        } catch (error: any) {
            if (error?.code === 11000) {
                const duplicateField = error.keyPattern
                    ? Object.keys(error.keyPattern)[0]
                    : error.keyValue
                        ? Object.keys(error.keyValue)[0]
                        : "Value";
                const fieldLabel = duplicateField
                    ? `${duplicateField.charAt(0).toUpperCase() + duplicateField.slice(1)}`
                    : "Value";
                throw new HttpException(400, `${fieldLabel} already exists`);
            }
            throw error;
        }
    }

    async loginUser(loginData: LoginUserDTO) {
        const user = await userRepository.getUserByEmail(loginData.email);
        if (!user) {
            throw new HttpException(400, "Invalid email");
        }
        const isPasswordValid = await bycryptjs.compare(
            loginData.password,  // client password
            user.password // database password
        );
        if (!isPasswordValid) {
            throw new HttpException(400, "Invalid password");
        }
        if (user.status === "suspended") {
            throw new HttpException(403, "This account has been suspended");
        }
        const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role }, // payload
            SECRET_KEY,
            { expiresIn: "30d" }
        );
        return { user, token }
    }

    async updateUser(id: string, updateData: UpdateUserDTO & { imageUrl?: string }): Promise<import("../models/user.model").IUser> {
        const user = await userRepository.getUserById(id);
        if (!user) {
            throw new HttpException(404, "User not found");
        }
        if (updateData.username && updateData.username !== user.username) {
            const existingUsername = await userRepository.getUserByUsername(updateData.username);
            if (existingUsername) {
                throw new HttpException(400, "Username already exists");
            }
        }
        const updated = await userRepository.update(id, updateData);
        if (!updated) {
            throw new HttpException(404, "User not found");
        }
        return updated;
    }

    async whoami(id: string) {
        const user = await userRepository.getUserById(id);
        if (!user) {
            throw new HttpException(404, "User not found");
        }
        return user;
    }

    async updateResume(id: string, resumeData: UpdateResumeDTO) {
        const user = await userRepository.getUserById(id);
        if (!user) {
            throw new HttpException(404, "User not found");
        }
        const updated = await userRepository.update(id, { resume: resumeData } as any);
        if (!updated) {
            throw new HttpException(404, "User not found");
        }
        return updated;
    }


    // ADMIN — list users with search/status filter + pagination
    async listUsers(query: UserListQuery) {
        const { users, total } = await userRepository.getAllPaginated(query);
        const counts = await userRepository.getStatusCounts();
        return {
            users,
            meta: { page: query.page, limit: query.limit, total },
            counts
        };
    }

    // ADMIN — create a user directly (can assign role)
    async adminCreateUser(userData: AdminCreateUserDTO): Promise<IUser> {
        const existingEmail = await userRepository.getUserByEmail(userData.email);
        if (existingEmail) {
            throw new HttpException(400, "Email already exists");
        }
        const existingUsername = await userRepository.getUserByUsername(userData.username);
        if (existingUsername) {
            throw new HttpException(400, "Username already exists");
        }
        const hashedPassword = await bycryptjs.hash(userData.password, 10);
        const user = await userRepository.createUser({
            ...userData,
            password: hashedPassword
        } as any);
        return user;
    }

    // ADMIN — suspend / re-activate a user
    async updateStatus(id: string, data: UpdateUserStatusDTO) {
        const updated = await userRepository.update(id, data as any);
        if (!updated) {
            throw new HttpException(404, "User not found");
        }
        return updated;
    }


    // request a password reset — always resolves the same way whether or not
    // the email exists, so responses can't be used to enumerate registered accounts
    async sendResetPasswordEmail(email: string) {
        const user = await userRepository.getUserByEmail(email);
        if (user) {
            const token = jwt.sign(
                { id: user._id, purpose: "password-reset" },
                SECRET_KEY,
                { expiresIn: "1h" }
            );
            const resetLink = `${CLIENT_URL}/reset-password?token=${token}`;
            const html = `
                <p>We received a request to reset your Rojgar password.</p>
                <p><a href="${resetLink}">Click here to choose a new password</a>. This link expires in 1 hour.</p>
                <p>If you didn't request this, you can safely ignore this email.</p>
            `;
            await sendEmail(user.email, "Reset your Rojgar password", html);
        }
    }

    async resetPassword(token: string, newPassword: string) {
        let decoded: any;
        try {
            decoded = jwt.verify(token, SECRET_KEY);
        } catch {
            throw new HttpException(400, "This reset link is invalid or has expired");
        }
        if (decoded?.purpose !== "password-reset") {
            throw new HttpException(400, "This reset link is invalid or has expired");
        }
        const user = await userRepository.getUserById(decoded.id);
        if (!user) {
            throw new HttpException(400, "This reset link is invalid or has expired");
        }
        const hashedPassword = await bycryptjs.hash(newPassword, 10);
        await userRepository.update(decoded.id, { password: hashedPassword } as any);
        return true;
    }

}