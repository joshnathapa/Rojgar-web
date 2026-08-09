"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { withdrawApplication } from "@/lib/api/application-actions";

export default function WithdrawButton({ id }: { id: string }) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);

    const onClick = async () => {
        if (!confirm("Withdraw this application?")) return;
        setBusy(true);
        try {
            await withdrawApplication(id);
            router.refresh();
        } finally {
            setBusy(false);
        }
    };

    return (
        <button
            onClick={onClick}
            disabled={busy}
            aria-label="Withdraw application"
            className="text-muted hover:text-danger disabled:opacity-50"
        >
            <Trash2 size={17} />
        </button>
    );
}
