"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateUserStatus } from "@/lib/api/user-admin-actions";

export default function UserStatusToggle({ id, status }: { id: string; status: "active" | "suspended" }) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);

    const onToggle = async () => {
        setBusy(true);
        try {
            await updateUserStatus(id, status === "active" ? "suspended" : "active");
            router.refresh();
        } finally {
            setBusy(false);
        }
    };

    return (
        <button
            onClick={onToggle}
            disabled={busy}
            className={`h-8 rounded-lg border px-3 text-xs font-semibold transition-colors disabled:opacity-50 ${
                status === "active"
                    ? "border-danger/30 text-danger hover:bg-danger/5"
                    : "border-success/30 text-success hover:bg-success/5"
            }`}
        >
            {status === "active" ? "Suspend" : "Activate"}
        </button>
    );
}
