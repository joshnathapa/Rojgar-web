"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, CalendarClock } from "lucide-react";
import { toggleSavedJob } from "@/lib/api/saved-actions";
import CompanyLogo from "@/app/_components/CompanyLogo";

export default function SavedJobCard({ saved }: { saved: any }) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);
    const job = saved.job;

    const handleUnsave = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setBusy(true);
        try {
            await toggleSavedJob(job._id);
            router.refresh();
        } finally {
            setBusy(false);
        }
    };

    if (!job) return null;

    return (
        <Link
            href={`/jobs/${job._id}`}
            className="block rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand"
        >
            <div className="flex items-start justify-between">
                <CompanyLogo logoUrl={job.companyId?.logoUrl} name={job.company} className="h-12 w-12 rounded-xl text-sm" />
                <button
                    type="button"
                    onClick={handleUnsave}
                    disabled={busy}
                    aria-label="Unsave job"
                    className="text-brand disabled:opacity-50"
                >
                    <Bookmark size={19} fill="currentColor" />
                </button>
            </div>

            <h3 className="mt-4 text-lg font-bold text-ink">{job.title}</h3>
            <p className="mt-1 text-sm text-body">
                {job.company} • {job.location}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
                {job.salaryLabel && (
                    <span className="rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-ink">
                        {job.salaryLabel}
                    </span>
                )}
                <span className="rounded-full bg-canvas-strong px-3 py-1 text-xs font-semibold text-brand">
                    {job.type}
                </span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="flex items-center gap-1.5 text-xs text-muted">
                    <CalendarClock size={13} />
                    Saved {new Date(saved.createdAt).toLocaleDateString()}
                </span>
                <span className="flex h-10 items-center rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong">
                    View Details
                </span>
            </div>
        </Link>
    );
}
