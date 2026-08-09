"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateApplicationStatus } from "@/lib/api/application-actions";

const STATUSES = ["Applied", "Reviewing", "Shortlisted", "Interview", "Rejected", "Offer Received", "Hired"];

const statusStyles: Record<string, string> = {
    Applied: "bg-canvas-strong text-brand",
    Reviewing: "bg-warning/10 text-warning",
    Shortlisted: "bg-success/10 text-success",
    Interview: "bg-accent/10 text-accent",
    Rejected: "bg-danger/10 text-danger",
    "Offer Received": "bg-success/15 text-success",
    Hired: "bg-brand/10 text-brand",
};

export default function ApplicationStatusSelect({ id, status }: { id: string; status: string }) {
    const router = useRouter();
    const [value, setValue] = useState(status);
    const [busy, setBusy] = useState(false);

    const onChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const next = e.target.value;
        setValue(next);
        setBusy(true);
        try {
            await updateApplicationStatus(id, { status: next });
            router.refresh();
        } finally {
            setBusy(false);
        }
    };

    return (
        <select
            value={value}
            onChange={onChange}
            disabled={busy}
            className={`rounded-full border-none px-3 py-1 text-xs font-semibold outline-none disabled:opacity-60 ${
                statusStyles[value] || statusStyles.Applied
            }`}
        >
            {STATUSES.map((s) => (
                <option key={s} value={s}>
                    {s}
                </option>
            ))}
        </select>
    );
}
