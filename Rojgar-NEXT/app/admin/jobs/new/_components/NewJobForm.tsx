"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createJob } from "@/lib/api/job-actions";

type Company = { _id: string; name: string; status: string };

export default function NewJobForm({ companies }: { companies: Company[] }) {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [companyId, setCompanyId] = useState(companies[0]?._id || "");

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);

        const selectedCompany = companies.find((c) => c._id === companyId);
        if (!selectedCompany) {
            setError("Select a company before creating this job.");
            return;
        }

        setSubmitting(true);
        const form = new FormData(e.currentTarget);

        const toLines = (key: string) =>
            String(form.get(key) || "")
                .split("\n")
                .map((s) => s.trim())
                .filter(Boolean);
        const toList = (key: string) =>
            String(form.get(key) || "")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean);

        try {
            await createJob({
                title: form.get("title"),
                company: selectedCompany.name,
                companyId: selectedCompany._id,
                department: form.get("department") || undefined,
                location: form.get("location"),
                type: form.get("type"),
                salaryLabel: form.get("salaryLabel") || undefined,
                openPositions: Number(form.get("openPositions")) || 1,
                deadline: form.get("deadline") || undefined,
                status: form.get("status"),
                skills: toList("skills"),
                description: form.get("description") || undefined,
                about: toLines("about"),
                requirements: toLines("requirements"),
                urgent: form.get("urgent") === "on",
            });
            router.push("/admin/jobs");
            router.refresh();
        } catch (err: any) {
            setError(err?.message || "Failed to create job");
            setSubmitting(false);
        }
    };

    if (companies.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-border-strong bg-surface p-10 text-center">
                <p className="text-sm text-body">
                    You need at least one company before you can post a job.
                </p>
                <Link
                    href="/admin/companies/new"
                    className="mt-4 inline-flex h-11 items-center rounded-lg bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-strong"
                >
                    Add Company
                </Link>
            </div>
        );
    }

    return (
        <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-surface p-7">
            {error && (
                <p className="mb-4 rounded-lg bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
                    {error}
                </p>
            )}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Job Title" name="title" required />
                <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                        Company
                    </label>
                    <select
                        value={companyId}
                        onChange={(e) => setCompanyId(e.target.value)}
                        required
                        className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink outline-none focus:border-brand"
                    >
                        {companies.map((c) => (
                            <option key={c._id} value={c._id}>
                                {c.name} {c.status !== "Active" ? `(${c.status})` : ""}
                            </option>
                        ))}
                    </select>
                </div>
                <Field label="Department" name="department" placeholder="e.g. Engineering Department" />
                <Field label="Location" name="location" required />
                <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                        Employment Type
                    </label>
                    <select
                        name="type"
                        defaultValue="Full-time"
                        className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink outline-none focus:border-brand"
                    >
                        <option>Full-time</option>
                        <option>Part-time</option>
                        <option>Contract</option>
                        <option>Remote</option>
                        <option>Internship</option>
                    </select>
                </div>
                <Field label="Salary Label" name="salaryLabel" placeholder="$140k - $180k" />
                <Field label="Open Positions" name="openPositions" type="number" defaultValue="1" />
                <Field label="Deadline" name="deadline" type="date" />
                <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                        Status
                    </label>
                    <select
                        name="status"
                        defaultValue="Draft"
                        className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink outline-none focus:border-brand"
                    >
                        <option>Draft</option>
                        <option>Published</option>
                        <option>Closed</option>
                    </select>
                </div>
            </div>

            <div className="mt-5">
                <Field label="Skills (comma-separated)" name="skills" placeholder="Figma, React, TypeScript" />
            </div>

            <div className="mt-5">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                    Short Description
                </label>
                <textarea
                    name="description"
                    rows={2}
                    className="w-full rounded-lg border border-border bg-surface-soft px-4 py-3 text-sm text-ink outline-none focus:border-brand"
                />
            </div>

            <div className="mt-5">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                    About the Role (one paragraph per line)
                </label>
                <textarea
                    name="about"
                    rows={4}
                    className="w-full rounded-lg border border-border bg-surface-soft px-4 py-3 text-sm text-ink outline-none focus:border-brand"
                />
            </div>

            <div className="mt-5">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                    Key Requirements (one per line)
                </label>
                <textarea
                    name="requirements"
                    rows={4}
                    className="w-full rounded-lg border border-border bg-surface-soft px-4 py-3 text-sm text-ink outline-none focus:border-brand"
                />
            </div>

            <label className="mt-5 flex items-center gap-2 text-sm text-body">
                <input type="checkbox" name="urgent" className="h-4 w-4 rounded border-border-strong text-brand focus:ring-brand" />
                Mark as urgent hiring
            </label>

            <button
                type="submit"
                disabled={submitting}
                className="mt-6 h-12 w-full rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-50 sm:w-auto sm:px-8"
            >
                {submitting ? "Creating..." : "Create Job"}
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
    defaultValue,
}: {
    label: string;
    name: string;
    type?: string;
    required?: boolean;
    placeholder?: string;
    defaultValue?: string;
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
                defaultValue={defaultValue}
                className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink placeholder:text-muted outline-none focus:border-brand"
            />
        </div>
    );
}
