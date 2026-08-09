"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateJob, deleteJob } from "@/lib/api/job-actions";

export default function JobStatusActions({ jobId, status }: { jobId: string; status: string }) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);

    const changeStatus = async (next: string) => {
        setBusy(true);
        try {
            await updateJob(jobId, { status: next });
            router.refresh();
        } finally {
            setBusy(false);
        }
    };

    const onDelete = async () => {
        if (!confirm("Delete this job posting? This cannot be undone.")) return;
        setBusy(true);
        try {
            await deleteJob(jobId);
            router.push("/admin/jobs");
            router.refresh();
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="flex flex-wrap gap-2">
            {["Draft", "Published", "Closed"]
                .filter((s) => s !== status)
                .map((s) => (
                    <button
                        key={s}
                        disabled={busy}
                        onClick={() => changeStatus(s)}
                        className="h-10 rounded-lg border border-border bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:bg-canvas disabled:opacity-50"
                    >
                        Mark {s}
                    </button>
                ))}
            <button
                disabled={busy}
                onClick={onDelete}
                className="h-10 rounded-lg border border-danger/30 bg-surface px-4 text-sm font-semibold text-danger transition-colors hover:bg-danger/5 disabled:opacity-50"
            >
                Delete
            </button>
        </div>
    );
}
