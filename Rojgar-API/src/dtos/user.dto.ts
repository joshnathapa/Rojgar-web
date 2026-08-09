import { z } from "zod";
import { UserSchema, ResumeSchema } from "../types/user.type";

// Create a DTO for creating a user
// export const CreateUserDTO = UserSchema.omit({ role: true });
export const CreateUserDTO = UserSchema.pick({
    firstName: true,
    lastName: true,
    email: true,
    username: true,
    phoneNumber: true,
    password: true
});
export type CreateUserDTO = z.infer<typeof CreateUserDTO>;

// Login Dto
// 1. Create new schame
// export const LoginUserDTO = z.object({
//     email: z.email(),
//     password: z.string().min(6, "Password must be at least 6 characters long")
// });
// 2. Reuse existing schema
export const LoginUserDTO = UserSchema.pick({
    email: true,
    password: true
});
export type LoginUserDTO = z.infer<typeof LoginUserDTO>;
// Update Dto — profile edit form (firstName/lastName/username/phoneNumber; imageUrl set server-side from upload)
export const UpdateUserDTO = UserSchema.pick({
    firstName: true,
    lastName: true,
    username: true,
    phoneNumber: true
}).partial();
export type UpdateUserDTO = z.infer<typeof UpdateUserDTO>;

// Resume Dto — "Fill Resume Details" form
export const UpdateResumeDTO = ResumeSchema;
export type UpdateResumeDTO = z.infer<typeof UpdateResumeDTO>;

// Admin — create a user directly (can set role), e.g. "Create User" button
export const AdminCreateUserDTO = UserSchema.pick({
    firstName: true,
    lastName: true,
    email: true,
    username: true,
    phoneNumber: true,
    password: true,
    role: true
});
export type AdminCreateUserDTO = z.infer<typeof AdminCreateUserDTO>;

// Admin — suspend/activate a user
export const UpdateUserStatusDTO = UserSchema.pick({ status: true });
export type UpdateUserStatusDTO = z.infer<typeof UpdateUserStatusDTO>;

// Admin — list query params
export const UserListQueryDTO = z.object({
    search: z.string().optional(),
    status: z.enum(["active", "suspended"]).optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(50).default(10)
});
export type UserListQueryDTO = z.infer<typeof UserListQueryDTO>;

// Forgot / Reset password
export const ForgotPasswordDTO = z.object({
    email: z.email("Invalid email address")
});
export type ForgotPasswordDTO = z.infer<typeof ForgotPasswordDTO>;

export const ResetPasswordDTO = z.object({
    token: z.string().min(1, "Reset token is required"),
    newPassword: z.string().min(6, "Password must be at least 6 characters long")
});
export type ResetPasswordDTO = z.infer<typeof ResetPasswordDTO>;
