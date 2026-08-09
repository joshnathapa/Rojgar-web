"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Link2, FileCheck2, AlertTriangle } from "lucide-react";
import { applyToJob } from "@/lib/api/application-actions";

type ApplyUser = {
    firstName?: string;
    lastName?: string;
    email?: string;
    phoneNumber?: string;
} | null;

export default function ApplyForm({
    user,
    jobId,
    jobTitle,
    hasResume,
    resumeTitle,
}: {
    user: ApplyUser;
    jobId: string;
    jobTitle: string;
    hasResume: boolean;
    resumeTitle?: string;
}) {
    const router = useRouter();
    const [agreed, setAgreed] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!agreed || !hasResume) return;
        setError(null);
        setSubmitting(true);
        try {
            await applyToJob(jobId);
            router.push("/dashboard/applications");
            router.refresh();
        } catch (err: any) {
            setError(err?.message || "Failed to submit application. Please try again.");
            setSubmitting(false);
        }
    };

    // no resume on file yet — block the apply flow entirely until one exists
    if (!hasResume) {
        return (
            <div className="rounded-2xl border border-border bg-surface p-8 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-warning/10 text-warning">
                    <AlertTriangle size={22} />
                </span>
                <h2 className="mt-4 text-lg font-bold text-ink">Complete your resume to apply</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-body">
                    You haven&apos;t filled in your resume details yet. Add your experience and
                    skills so the recruiter can see who you are before you apply for {jobTitle}.
                </p>
                <Link
                    href={`/dashboard/profile/resume/edit?next=/jobs/${jobId}/apply`}
                    className="mt-5 inline-flex h-11 items-center rounded-lg bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
                >
                    Fill Resume Details
                </Link>
            </div>
        );
    }

    return (
        <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-surface p-8">
            {error && (
                <p className="mb-6 rounded-lg bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
                    {error}
                </p>
            )}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Field label="Full Name" defaultValue={fullName} placeholder="Jordan Alvarez" />
                <Field label="Email Address" defaultValue={user?.email} placeholder="you@example.com" type="email" />
                <Field
                    label="Phone Number"
                    defaultValue={user?.phoneNumber}
                    placeholder="+1 (555) 000-0000"
                />
                <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                        Portfolio Link
                    </label>
                    <div className="relative">
                        <Link2
                            size={16}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                        />
                        <input
                            type="url"
                            placeholder="https://portfolio.com"
                            className="h-12 w-full rounded-lg border border-border bg-surface-soft pl-9 pr-4 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-brand"
                        />
                    </div>
                </div>
            </div>

            <hr className="my-6 border-border" />

            <h2 className="text-lg font-bold text-ink">Work Experience &amp; Documents</h2>

            <div className="mt-4">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                    Resume on File
                </label>
                <div className="flex items-center gap-3 rounded-lg border border-success/30 bg-success/5 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                        <FileCheck2 size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ink">
                            {resumeTitle || "Your Rojgar resume"}
                        </p>
                        <p className="text-xs text-muted">
                            Your profile resume will be shared with this application.
                        </p>
                    </div>
                    <Link
                        href="/dashboard/profile/resume/edit"
                        className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                    >
                        Edit
                    </Link>
                </div>
            </div>

            <div className="mt-5">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                    Cover Letter (Optional)
                </label>
                <textarea
                    rows={5}
                    placeholder={`Tell us why you're a great fit for the ${jobTitle} role...`}
                    className="w-full rounded-lg border border-border bg-surface-soft px-4 py-3 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-brand"
                />
            </div>

            <hr className="my-6 border-border" />

            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <label className="flex items-start gap-2.5 text-sm text-body">
                    <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-border-strong text-brand focus:ring-brand"
                    />
                    <span>
                        I agree to the{" "}
                        <a href="/terms" className="font-semibold text-brand hover:underline">
                            Terms of Service
                        </a>{" "}
                        and{" "}
                        <a href="/privacy" className="font-semibold text-brand hover:underline">
                            Privacy Policy
                        </a>
                        .
                    </span>
                </label>
                <button
                    type="submit"
                    disabled={!agreed || submitting}
                    className="h-12 w-full rounded-lg bg-brand px-8 text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-50 sm:w-auto"
                >
                    {submitting ? "Submitting..." : "Submit Application"}
                </button>
            </div>
        </form>
    );
}

function Field({
    label,
    defaultValue,
    placeholder,
    type = "text",
}: {
    label: string;
    defaultValue?: string;
    placeholder?: string;
    type?: string;
}) {
    return (
        <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                {label}
            </label>
            <input
                type={type}
                defaultValue={defaultValue}
                placeholder={placeholder}
                className="h-12 w-full rounded-lg border border-border bg-surface-soft px-4 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-brand"
            />
        </div>
    );
}
