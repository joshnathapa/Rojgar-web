// app/(auth)/_components/schema.ts
import { z } from "zod";

export const registerSchema = z.object({
    email: z.email("Invalid email address"),
    firstName: z.string("Firstname must be string")
        .min(2, "First name must be at least 2 characters long"),
    lastName: z.string("Last name must be string")
        .min(2, "Last name must be at least 2 characters long"),
    username: z.string("Username must be string")
        .min(3, "Username must be at least 3 characters long"),
    phoneNumber: z.string("Phone number must be string")
        .min(10, "Phone number must be at least 10 digits")
        .max(15, "Phone number can be at most 15 digits"),
    password: z.string("Password must be string")
        .min(6, "Password must be at least 6 characters long"),
    confirmPassword: z.string("Confirm Password must be string")
        .min(6, "Confirm Password must be at least 6 characters long")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
});

export type RegisterFormData = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
    email: z.email("Invalid email address"),
    password: z.string("Password must be string")
        .min(6, "Password must be at least 6 characters long")
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({
    email: z.email("Invalid email address")
});
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
    password: z.string("Password must be string")
        .min(6, "Password must be at least 6 characters long"),
    confirmPassword: z.string("Confirm Password must be string")
        .min(6, "Confirm Password must be at least 6 characters long")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
});
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;