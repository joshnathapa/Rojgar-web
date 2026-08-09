import { UserService } from "../services/user.service";
import { z } from "zod";
import { CreateUserDTO, LoginUserDTO, UpdateUserDTO, UpdateResumeDTO, AdminCreateUserDTO, UpdateUserStatusDTO, UserListQueryDTO, ForgotPasswordDTO, ResetPasswordDTO } from "../dtos/user.dto";
import { ApiResponseHelper } from "../utils/apihelper.util";
import { sanitizeUser, sanitizeUsers } from "../utils/sanitize-user.util";
import { Request, Response } from "express";
const userService = new UserService();

export class UserController {
    async createUser(req: Request, res: Response) {
        try {
            const userData = CreateUserDTO.safeParse(req.body);
            if (!userData.success) {
                return ApiResponseHelper
                    .error(res, z.prettifyError(userData.error), 400);
            }
            const user = await userService.createUser(userData.data);
            return ApiResponseHelper.success(res, sanitizeUser(user), "User created successfully", 201);
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(
                res,
                error.message || "Internal Server Error",
                error.status || 500
            );
        }
    }

    async loginUser(req: Request, res: Response) {
        try {
            const parsedData = LoginUserDTO.safeParse(req.body);
            if (!parsedData.success) {
                return ApiResponseHelper
                    .error(res, z.prettifyError(parsedData.error), 400);
            }
            const { user, token } = await userService.loginUser(parsedData.data);
            return ApiResponseHelper.success(res, { user: sanitizeUser(user), token }, "Login successful");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(
                res,
                error.message || "Internal Server Error",
                error.status || 500
            );
        }
    }

    async updateUser(req: Request, res: Response) {
        try {
            const userId = (req.user as any)?._id;
            const filename = req.file?.filename;
            const parsed = UpdateUserDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper
                    .error(res, z.prettifyError(parsed.error), 400);
            }
            const updateData = {
                ...parsed.data,
                ...(filename && { imageUrl: "/uploads/" + filename })
            };
            const user = await userService.updateUser(userId, updateData);
            return ApiResponseHelper.success(res, sanitizeUser(user), "Profile updated successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(
                res,
                error.message || "Internal Server Error",
                error.status || 500
            );
        }
    }

    async whoami(req: Request, res: Response) {
        try {
            const userId = (req.user as any)?._id;
            const user = await userService.whoami(userId);
            return ApiResponseHelper.success(res, sanitizeUser(user), "User info retrieved");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(
                res,
                error.message || "Internal Server Error",
                error.status || 500
            );
        }
    }

    async updateResume(req: Request, res: Response) {
        try {
            const userId = (req.user as any)?._id;
            const parsed = UpdateResumeDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper
                    .error(res, z.prettifyError(parsed.error), 400);
            }
            const user = await userService.updateResume(userId, parsed.data);
            return ApiResponseHelper.success(res, sanitizeUser(user), "Resume updated successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(
                res,
                error.message || "Internal Server Error",
                error.status || 500
            );
        }
    }


    // ADMIN — list users (search/status/pagination)
    async listUsers(req: Request, res: Response) {
        try {
            const parsed = UserListQueryDTO.safeParse(req.query);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const { users, meta, counts } = await userService.listUsers(parsed.data);
            return ApiResponseHelper.success(res, { users: sanitizeUsers(users), counts }, "Users fetched successfully", 200, meta);
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    // ADMIN — create a user directly
    async adminCreateUser(req: Request, res: Response) {
        try {
            const parsed = AdminCreateUserDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const user = await userService.adminCreateUser(parsed.data);
            return ApiResponseHelper.success(res, sanitizeUser(user), "User created successfully", 201);
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    // ADMIN — suspend / re-activate a user
    async updateStatus(req: Request, res: Response) {
        try {
            const parsed = UpdateUserStatusDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            const user = await userService.updateStatus(req.params.id, parsed.data);
            return ApiResponseHelper.success(res, sanitizeUser(user), "User status updated successfully");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }


    // request a password reset email
    async forgotPassword(req: Request, res: Response) {
        try {
            const parsed = ForgotPasswordDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            await userService.sendResetPasswordEmail(parsed.data.email);
            // same message whether or not the account exists
            return ApiResponseHelper.success(
                res,
                null,
                "If an account exists for that email, a password reset link has been sent."
            );
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

    // complete a password reset using the emailed token
    async resetPassword(req: Request, res: Response) {
        try {
            const parsed = ResetPasswordDTO.safeParse(req.body);
            if (!parsed.success) {
                return ApiResponseHelper.error(res, z.prettifyError(parsed.error), 400);
            }
            await userService.resetPassword(parsed.data.token, parsed.data.newPassword);
            return ApiResponseHelper.success(res, null, "Your password has been reset successfully.");
        } catch (error: Error | any | unknown) {
            return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
        }
    }

}
