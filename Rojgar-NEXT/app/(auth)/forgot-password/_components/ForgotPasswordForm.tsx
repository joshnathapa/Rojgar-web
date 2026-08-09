"use client";
import { useForm } from "react-hook-form";
import { ForgotPasswordFormData, forgotPasswordSchema } from "@/app/(auth)/_components/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft } from "lucide-react";
import { handleForgotPassword } from "@/lib/actions/auth-action";

export default function ForgotPasswordForm() {
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = async (data: ForgotPasswordFormData) => {
        setError("");
        try {
            const result = await handleForgotPassword(data.email);
            if (result.success) {
                setSubmitted(true);
            } else {
                setError(result.message || "Failed to send reset email");
            }
        } catch (err: any) {
            setError(err?.message || "Failed to send reset email");
        }
    };

    if (submitted) {
        return (
            <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 text-center shadow-sm sm:p-10">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
                    <Mail size={22} />
                </span>
                <h1 className="mt-4 text-xl font-bold text-ink">Check your email</h1>
                <p className="mt-2 text-sm text-body">
                    If an account exists for that email, we&apos;ve sent a link to reset your
                    password. The link expires in 1 hour.
                </p>
                <Link
                    href="/login"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                    <ArrowLeft size={15} />
                    Back to login
                </Link>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-sm sm:p-10">
            <h1 className="text-2xl font-bold text-ink">Forgot Password?</h1>
            <p className="mt-1 text-sm text-body">
                Enter the email on your account and we&apos;ll send you a link to reset your
                password.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8">
                {error && (
                    <div className="mb-5 rounded-lg border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
                        {error}
                    </div>
                )}

                <div className="mb-6">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                        Email Address
                    </label>
                    <div className="relative">
                        <Mail
                            size={18}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                        />
                        <input
                            type="email"
                            {...register("email")}
                            placeholder="alex@example.com"
                            className="h-12 w-full rounded-lg border border-border bg-surface-soft pl-10 pr-4 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-brand"
                        />
                    </div>
                    {errors.email && (
                        <span className="mt-1 block text-sm text-danger">{errors.email.message}</span>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex h-12 w-full items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-60"
                >
                    {isSubmitting ? "Sending..." : "Send Reset Link"}
                </button>

                <p className="mt-6 text-center text-sm text-body">
                    Remembered your password?{" "}
                    <Link href="/login" className="font-semibold text-brand hover:underline">
                        Back to login
                    </Link>
                </p>
            </form>
        </div>
    );
}
