"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bookmark } from "lucide-react";
import { toggleSavedJob } from "@/lib/api/saved-actions";

export default function SaveJobButton({ jobId }: { jobId: string }) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);

    const onClick = async () => {
        setBusy(true);
        try {
            await toggleSavedJob(jobId);
            router.refresh();
        } catch {
            // likely signed out — the apply/save flow already gates via proxy.ts for apply;
            // saving silently no-ops here rather than breaking the page
        } finally {
            setBusy(false);
        }
    };

    return (
        <button
            onClick={onClick}
            disabled={busy}
            aria-label="Save job"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:text-brand disabled:opacity-50"
        >
            <Bookmark size={18} />
        </button>
    );
}
