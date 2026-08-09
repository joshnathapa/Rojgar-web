"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Building2 } from "lucide-react";
import { createCompany } from "@/lib/api/company-actions";

export default function NewCompanyForm() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);

    const onLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) {
            setLogoPreview(null);
            return;
        }
        setLogoPreview(URL.createObjectURL(file));
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);
        const form = new FormData(e.currentTarget);
        // drop the file field entirely when nothing was chosen, so the
        // backend doesn't see an empty file part
        if (!(form.get("logo") as File)?.size) {
            form.delete("logo");
        }
        try {
            await createCompany(form);
            router.push("/admin/companies");
            router.refresh();
        } catch (err: any) {
            setError(err?.message || "Failed to create company");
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

            <div className="mb-6">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                    Company Logo
                </label>
                <div className="flex items-center gap-4">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-canvas-strong text-brand">
                        {logoPreview ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={logoPreview} alt="Logo preview" className="h-full w-full object-cover" />
                        ) : (
                            <Building2 size={26} />
                        )}
                    </span>
                    <div>
                        <input
                            type="file"
                            name="logo"
                            accept="image/png,image/jpeg,image/jpg,image/webp"
                            onChange={onLogoChange}
                            className="block text-sm text-body file:mr-4 file:h-9 file:rounded-lg file:border-0 file:bg-canvas file:px-4 file:text-sm file:font-semibold file:text-ink hover:file:bg-canvas-strong"
                        />
                        <p className="mt-1 text-xs text-muted">PNG, JPG or WEBP. Up to 5MB.</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Company Name" name="name" required />
                <Field label="Industry" name="industry" required placeholder="e.g. Software Development" />
                <Field label="Contact Email" name="contactEmail" type="email" required />
                <Field label="Contact Phone" name="contactPhone" />
                <Field label="Website" name="website" placeholder="example.com" />
                <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                        Status
                    </label>
                    <select
                        name="status"
                        defaultValue="Pending"
                        className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink outline-none focus:border-brand"
                    >
                        <option value="Pending">Pending</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>
            </div>

            <button
                type="submit"
                disabled={submitting}
                className="mt-6 h-12 w-full rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-50 sm:w-auto sm:px-8"
            >
                {submitting ? "Creating..." : "Create Company"}
            </button>
        </form>
    );
}

function Field({
    label,
    name,
    type = "text",
    required = false,
    placeholder,
}: {
    label: string;
    name: string;
    type?: string;
    required?: boolean;
    placeholder?: string;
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
                placeholder={placeholder}
                className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink placeholder:text-muted outline-none focus:border-brand"
            />
        </div>
    );
}
