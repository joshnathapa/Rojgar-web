// app/(auth)/_components/RegisterForm.tsx
"use client";
import { useForm } from "react-hook-form";
import { registerSchema, RegisterFormData } from "@/app/(auth)/_components/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, AtSign, Mail, Lock, Phone, Eye, EyeOff, ArrowRight } from "lucide-react";
import { handleRegisterUser } from "@/lib/actions/auth-action";

export default function RegisterForm() {
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [agreed, setAgreed] = useState(false);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = (data: RegisterFormData) => {
        setError('');
        startTransition(
            async () => {
                try {
                    const result = await handleRegisterUser(data);
                    if (result.success) {
                        router.push("/login");
                    } else {
                        setError(result.message || 'Registration failed');
                    }
                } catch (error: any) {
                    setError(error?.message || 'Registration failed');
                }
            }
        );
    }

    const fieldClass = "h-12 w-full rounded-lg border border-border bg-surface-soft pl-10 pr-4 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-brand";
    const labelClass = "mb-2 block text-sm font-medium text-ink";
    const errClass = "mt-1 block text-sm text-danger";
    const iconClass = "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted";

    return (
        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-sm sm:p-10">
            <h1 className="text-center text-2xl font-bold text-ink">Create Account</h1>
            <p className="mt-1 text-center text-sm text-body">Join Rojgar to accelerate your career growth.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8">
                {error && (
                    <div className="mb-5 rounded-lg border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
                        {error}
                    </div>
                )}

                <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <label className={labelClass}>First Name</label>
                        <div className="relative">
                            <User size={18} className={iconClass} />
                            <input
                                type="text"
                                {...register("firstName")}
                                placeholder="Jane"
                                className={fieldClass}
                            />
                        </div>
                        {errors.firstName && <span className={errClass}>{errors.firstName.message}</span>}
                    </div>
                    <div>
                        <label className={labelClass}>Last Name</label>
                        <div className="relative">
                            <User size={18} className={iconClass} />
                            <input
                                type="text"
                                {...register("lastName")}
                                placeholder="Doe"
                                className={fieldClass}
                            />
                        </div>
                        {errors.lastName && <span className={errClass}>{errors.lastName.message}</span>}
                    </div>
                </div>

                <div className="mb-5">
                    <label className={labelClass}>Username</label>
                    <div className="relative">
                        <AtSign size={18} className={iconClass} />
                        <input
                            type="text"
                            {...register("username")}
                            placeholder="janedoe"
                            className={fieldClass}
                        />
                    </div>
                    {errors.username && <span className={errClass}>{errors.username.message}</span>}
                </div>

                <div className="mb-5">
                    <label className={labelClass}>Email Address</label>
                    <div className="relative">
                        <Mail size={18} className={iconClass} />
                        <input
                            type="email"
                            {...register("email")}
                            placeholder="jane@example.com"
                            className={fieldClass}
                        />
                    </div>
                    {errors.email && <span className={errClass}>{errors.email.message}</span>}
                </div>

                <div className="mb-5">
                    <label className={labelClass}>Phone Number</label>
                    <div className="relative">
                        <Phone size={18} className={iconClass} />
                        <input
                            type="tel"
                            {...register("phoneNumber")}
                            placeholder="1234567890"
                            className={fieldClass}
                        />
                    </div>
                    {errors.phoneNumber && <span className={errClass}>{errors.phoneNumber.message}</span>}
                </div>

                <div className="mb-5">
                    <label className={labelClass}>Password</label>
                    <div className="relative">
                        <Lock size={18} className={iconClass} />
                        <input
                            type={showPassword ? "text" : "password"}
                            {...register("password")}
                            placeholder="••••••••"
                            className={`${fieldClass} pr-11`}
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
                    {errors.password ? (
                        <span className={errClass}>{errors.password.message}</span>
                    ) : (
                        <p className="mt-1 text-xs text-muted">Must be at least 6 characters long.</p>
                    )}
                </div>

                <div className="mb-6">
                    <label className={labelClass}>Confirm Password</label>
                    <div className="relative">
                        <Lock size={18} className={iconClass} />
                        <input
                            type={showConfirm ? "text" : "password"}
                            {...register("confirmPassword")}
                            placeholder="••••••••"
                            className={`${fieldClass} pr-11`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirm((v) => !v)}
                            aria-label={showConfirm ? "Hide password" : "Show password"}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-ink"
                        >
                            {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                    {errors.confirmPassword && <span className={errClass}>{errors.confirmPassword.message}</span>}
                </div>

                <label className="mb-6 flex items-start gap-2 text-sm text-body">
                    <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-border-strong text-brand focus:ring-brand"
                    />
                    <span>
                        I agree to the{" "}
                        <Link href="/terms" className="font-medium text-brand hover:underline">Terms of Service</Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="font-medium text-brand hover:underline">Privacy Policy</Link>.
                    </span>
                </label>

                <button
                    type="submit"
                    disabled={isSubmitting || isPending || !agreed}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-60"
                >
                    {isPending ? "Creating account..." : "Create Account"}
                    {!isPending && <ArrowRight size={16} />}
                </button>

                <p className="mt-6 text-center text-sm text-body">
                    Already have an account?{" "}
                    <Link href="/login" className="font-semibold text-brand hover:underline">Log in</Link>
                </p>
            </form>
        </div>
    );
}
