// app/dashboard/_components/DashboardSidebar.tsx
"use client";

import Link from "next/link";
import { useTransition } from "react";
import { usePathname } from "next/navigation";
import {
    LayoutGrid,
    Briefcase,
    FileText,
    Bookmark,
    User,
    HelpCircle,
    LogOut,
} from "lucide-react";
import Logo from "@/app/_components/Logo";
import UserAvatar from "@/app/_components/UserAvatar";
import { handleLogout } from "@/lib/actions/auth-action";

type SidebarUser = {
    firstName?: string;
    lastName?: string;
    username?: string;
    email?: string;
    imageUrl?: string;
} | null;

const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
    { href: "/jobs", label: "Jobs", icon: Briefcase },
    { href: "/dashboard/applications", label: "Applications", icon: FileText },
    { href: "/dashboard/saved", label: "Saved", icon: Bookmark },
    { href: "/dashboard/profile", label: "Profile", icon: User },
];

export default function DashboardSidebar({ user }: { user: SidebarUser }) {
    const pathname = usePathname();
    const [isLoggingOut, startLogout] = useTransition();
    const displayName =
        [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
        user?.username ||
        user?.email ||
        "Guest";

    const isActive = (href: string) =>
        href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);

    return (
        <aside className="hidden w-[280px] shrink-0 flex-col overflow-hidden border-r border-border bg-surface lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:h-screen">
            <div className="px-6 pt-8 pb-6">
                <Logo href="/dashboard" />
            </div>

            <div className="mx-6 mb-6 flex items-center gap-3 rounded-xl bg-canvas px-4 py-3">
                <UserAvatar
                    imageUrl={user?.imageUrl}
                    name={user?.firstName || user?.username || user?.email}
                    className="h-10 w-10 rounded-full text-sm"
                />
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{displayName}</p>
                    <p className="truncate text-xs text-muted">Product Designer</p>
                </div>
            </div>

            <nav className="flex-1 space-y-1 px-4">
                {navItems.map((item) => {
                    const active = isActive(item.href);
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                                active
                                    ? "bg-canvas-strong text-brand"
                                    : "text-body hover:bg-canvas hover:text-ink"
                            }`}
                        >
                            <span
                                className={`relative flex h-5 w-5 items-center justify-center ${
                                    active ? "text-brand" : "text-muted"
                                }`}
                            >
                                {active && (
                                    <span className="absolute -left-[19px] h-5 w-[3px] rounded-full bg-brand" />
                                )}
                                <Icon size={18} />
                            </span>
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="space-y-1 border-t border-border px-4 py-6">
                <Link
                    href="/help"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-canvas hover:text-ink"
                >
                    <HelpCircle size={18} />
                    Help Center
                </Link>
                <button
                    type="button"
                    disabled={isLoggingOut}
                    onClick={() => startLogout(() => handleLogout())}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-danger transition-colors hover:bg-danger/5 disabled:opacity-60"
                >
                    <LogOut size={18} />
                    {isLoggingOut ? "Logging out..." : "Logout"}
                </button>
            </div>
        </aside>
    );
}
