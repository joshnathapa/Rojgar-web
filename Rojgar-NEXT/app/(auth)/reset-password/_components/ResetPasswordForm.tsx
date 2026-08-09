"use client";
import { useForm } from "react-hook-form";
import { ResetPasswordFormData, resetPasswordSchema } from "@/app/(auth)/_components/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { handleResetPassword } from "@/lib/actions/auth-action";

export default function ResetPasswordForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get("token");

    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [done, setDone] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ResetPasswordFormData>({
        resolver: zodResolver(resetPasswordSchema),
    });

    const onSubmit = async (data: ResetPasswordFormData) => {
        setError("");
        if (!token) {
            setError("This reset link is missing its token. Please request a new one.");
            return;
        }
        try {
            const result = await handleResetPassword(token, data.password);
            if (result.success) {
                setDone(true);
                setTimeout(() => router.push("/login"), 2000);
            } else {
                setError(result.message || "Failed to reset password");
            }
        } catch (err: any) {
            setError(err?.message || "Failed to reset password");
        }
    };

    if (!token) {
        return (
            <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 text-center shadow-sm sm:p-10">
                <h1 className="text-xl font-bold text-ink">Invalid reset link</h1>
                <p className="mt-2 text-sm text-body">
                    This link is missing its reset token. Please request a new one.
                </p>
                <Link
                    href="/forgot-password"
                    className="mt-6 inline-block text-sm font-semibold text-brand hover:underline"
                >
                    Request a new link
                </Link>
            </div>
        );
    }

    if (done) {
        return (
            <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 text-center shadow-sm sm:p-10">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
                    <CheckCircle2 size={22} />
                </span>
                <h1 className="mt-4 text-xl font-bold text-ink">Password reset</h1>
                <p className="mt-2 text-sm text-body">
                    Your password has been updated. Taking you to login...
                </p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-sm sm:p-10">
            <h1 className="text-2xl font-bold text-ink">Choose a new password</h1>
            <p className="mt-1 text-sm text-body">Make it at least 6 characters.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8">
                {error && (
                    <div className="mb-5 rounded-lg border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
                        {error}
                    </div>
                )}

                <div className="mb-5">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                        New Password
                    </label>
                    <div className="relative">
                        <Lock
                            size={18}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                        />
                        <input
                            type={showPassword ? "text" : "password"}
                            {...register("password")}
                            placeholder="••••••••"
                            className="h-12 w-full rounded-lg border border-border bg-surface-soft pl-10 pr-11 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-brand"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-ink"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                    {errors.password && (
                        <span className="mt-1 block text-sm text-danger">{errors.password.message}</span>
                    )}
                </div>

                <div className="mb-6">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                        Confirm New Password
                    </label>
                    <div className="relative">
                        <Lock
                            size={18}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                        />
                        <input
                            type={showPassword ? "text" : "password"}
                            {...register("confirmPassword")}
                            placeholder="••••••••"
                            className="h-12 w-full rounded-lg border border-border bg-surface-soft pl-10 pr-4 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-brand"
                        />
                    </div>
                    {errors.confirmPassword && (
                        <span className="mt-1 block text-sm text-danger">
                            {errors.confirmPassword.message}
                        </span>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex h-12 w-full items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-60"
                >
                    {isSubmitting ? "Saving..." : "Reset Password"}
                </button>
            </form>
        </div>
    );
}
