"use client";

import { Bell } from "lucide-react";
import type { ReactNode } from "react";
import UserAvatar from "@/app/_components/UserAvatar";

type TopbarUser = {
    firstName?: string;
    lastName?: string;
    username?: string;
    email?: string;
    role?: string;
    imageUrl?: string;
} | null;

export default function AdminTopbar({
    user,
    searchPlaceholder = "Search data, candidates, jobs...",
    rightSlot,
}: {
    user: TopbarUser;
    searchPlaceholder?: string;
    rightSlot?: ReactNode;
}) {
    const displayName =
        [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
        user?.username ||
        "Admin";

    return (
        <header className="sticky top-0 z-40 flex h-20 shrink-0 items-center gap-4 border-b border-border bg-surface px-6 lg:px-10">
            <div className="relative w-full max-w-xl">
                <input
                    type="text"
                    placeholder={searchPlaceholder}
                    className="h-11 w-full rounded-lg border-none bg-canvas px-4 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:ring-2 focus:ring-brand/30"
                />
            </div>

            <div className="ml-auto flex items-center gap-4">
                {rightSlot}
                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative flex h-10 w-10 items-center justify-center rounded-full text-body transition-colors hover:bg-canvas hover:text-ink"
                >
                    <Bell size={19} />
                </button>
                <div className="flex items-center gap-3">
                    <div className="text-right">
                        <p className="text-sm font-semibold text-ink">{displayName}</p>
                        <p className="text-xs uppercase tracking-wide text-muted">
                            {user?.role || "Admin"}
                        </p>
                    </div>
                    <UserAvatar
                        imageUrl={user?.imageUrl}
                        name={displayName}
                        className="h-10 w-10 rounded-full text-sm"
                    />
                </div>
            </div>
        </header>
    );
}
