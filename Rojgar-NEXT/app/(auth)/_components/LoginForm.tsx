// app/(auth)/_components/LoginForm.tsx
"use client";
import { useForm } from "react-hook-form";
import { LoginFormData, loginSchema } from "@/app/(auth)/_components/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { handleLoginUser } from "@/lib/actions/auth-action";

export default function LoginForm() {
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const nextPath = searchParams.get("next") || "/dashboard";

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = (data: LoginFormData) => {
        setError('');
        startTransition(
            async () => {
                try {
                    const result = await handleLoginUser(data);
                    if (result.success) {
                        const role = result.data?.user?.role;
                        router.push(role === "admin" ? "/admin/dashboard" : nextPath);
                    } else {
                        setError(result.message || 'Login failed');
                    }
                } catch (error: any) {
                    setError(error?.message || 'Login failed');
                }
            }
        );
    }

    return (
        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-sm sm:p-10">
            <h1 className="text-2xl font-bold text-ink">Rojgar</h1>
            <p className="mt-1 text-sm text-body">Welcome back. Please enter your details.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8">
                {error && (
                    <div className="mb-5 rounded-lg border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
                        {error}
                    </div>
                )}

                <div className="mb-5">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                        Email Address
                    </label>
                    <div className="relative">
                        <Mail size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                        <input
                            type="email"
                            {...register("email")}
                            placeholder="alex@example.com"
                            className="h-12 w-full rounded-lg border border-border bg-surface-soft pl-10 pr-4 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-brand"
                        />
                    </div>
                    {errors.email && <span className="mt-1 block text-sm text-danger">{errors.email.message}</span>}
                </div>

                <div className="mb-4">
                    <div className="mb-2 flex items-center justify-between">
                        <label className="text-xs font-semibold uppercase tracking-[1px] text-body">
                            Password
                        </label>
                        <Link href="/forgot-password" className="text-xs font-semibold text-brand hover:underline">
                            Forgot Password?
                        </Link>
                    </div>
                    <div className="relative">
                        <Lock size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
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
                    {errors.password && <span className="mt-1 block text-sm text-danger">{errors.password.message}</span>}
                </div>

                <label className="mb-6 flex items-center gap-2 text-sm text-body">
                    <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-border-strong text-brand focus:ring-brand"
                    />
                    Remember me for 30 days
                </label>

                <button
                    type="submit"
                    disabled={isSubmitting || isPending}
                    className="flex h-12 w-full items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-60"
                >
                    {isPending ? "Signing in..." : "Login"}
                </button>

                <div className="my-6 flex items-center gap-3">
                    <div className="h-px flex-1 bg-border" />
                    <span className="text-xs text-muted">Or continue with</span>
                    <div className="h-px flex-1 bg-border" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        className="flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-surface text-sm font-medium text-ink transition-colors hover:bg-surface-soft"
                    >
                        Google
                    </button>
                    <button
                        type="button"
                        className="flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-surface text-sm font-medium text-ink transition-colors hover:bg-surface-soft"
                    >
                        LinkedIn
                    </button>
                </div>

                <p className="mt-6 text-center text-sm text-body">
                    Don&apos;t have an account?{" "}
                    <Link href="/register" className="font-semibold text-brand hover:underline">Sign up for free</Link>
                </p>
            </form>
        </div>
    );
}
