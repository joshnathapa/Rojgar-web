// app/dashboard/_components/DashboardTopbar.tsx
"use client";

import Link from "next/link";
import { Bell, Settings, Search } from "lucide-react";
import type { ReactNode } from "react";
import UserAvatar from "@/app/_components/UserAvatar";

type TopbarUser = {
    firstName?: string;
    username?: string;
    email?: string;
    imageUrl?: string;
} | null;

export default function DashboardTopbar({
    user,
    searchPlaceholder = "Search for jobs, companies...",
    hasNotification = true,
    rightSlot,
}: {
    user: TopbarUser;
    searchPlaceholder?: string;
    hasNotification?: boolean;
    rightSlot?: ReactNode;
}) {

    return (
        <header className="sticky top-0 z-40 flex h-20 shrink-0 items-center gap-4 border-b border-border bg-surface px-6 lg:px-10">
            <div className="relative w-full max-w-xl">
                <Search
                    size={18}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                    type="text"
                    placeholder={searchPlaceholder}
                    className="h-11 w-full rounded-lg border-none bg-canvas pl-11 pr-4 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:ring-2 focus:ring-brand/30"
                />
            </div>

            <div className="ml-auto flex items-center gap-3">
                {rightSlot}
                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative flex h-10 w-10 items-center justify-center rounded-full text-body transition-colors hover:bg-canvas hover:text-ink"
                >
                    <Bell size={19} />
                    {hasNotification && (
                        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-danger" />
                    )}
                </button>
                <button
                    type="button"
                    aria-label="Settings"
                    className="flex h-10 w-10 items-center justify-center rounded-full text-body transition-colors hover:bg-canvas hover:text-ink"
                >
                    <Settings size={19} />
                </button>
                <Link href="/dashboard/profile" aria-label="Your profile">
                    <UserAvatar
                        imageUrl={user?.imageUrl}
                        name={user?.firstName || user?.username || user?.email}
                        className="h-10 w-10 rounded-full text-sm"
                    />
                </Link>
            </div>
        </header>
    );
}
