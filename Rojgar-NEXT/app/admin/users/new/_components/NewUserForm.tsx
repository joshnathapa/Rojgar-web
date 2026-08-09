"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createUserAsAdmin } from "@/lib/api/user-admin-actions";

export default function NewUserForm() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);
        const form = new FormData(e.currentTarget);
        try {
            await createUserAsAdmin({
                firstName: form.get("firstName"),
                lastName: form.get("lastName"),
                email: form.get("email"),
                username: form.get("username"),
                phoneNumber: form.get("phoneNumber") || undefined,
                password: form.get("password"),
                role: form.get("role"),
            });
            router.push("/admin/users");
            router.refresh();
        } catch (err: any) {
            setError(err?.message || "Failed to create user");
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-surface p-7">
            {error && (
                <p className="mb-4 rounded-lg bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
                    {error}
                </p>
            )}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="First Name" name="firstName" required />
                <Field label="Last Name" name="lastName" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Username" name="username" required />
                <Field label="Phone Number" name="phoneNumber" />
                <Field label="Password" name="password" type="password" required />
                <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                        Role
                    </label>
                    <select
                        name="role"
                        defaultValue="user"
                        className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink outline-none focus:border-brand"
                    >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
            </div>

            <button
                type="submit"
                disabled={submitting}
                className="mt-6 h-12 w-full rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-50 sm:w-auto sm:px-8"
            >
                {submitting ? "Creating..." : "Create User"}
            </button>
        </form>
    );
}

function Field({
    label,
    name,
    type = "text",
    required = false,
}: {
    label: string;
    name: string;
    type?: string;
    required?: boolean;
}) {
    return (
        <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                {label}
            </label>
            <input
                type={type}
                name={name}
                required={required}
                className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink outline-none focus:border-brand"
            />
        </div>
    );
}
