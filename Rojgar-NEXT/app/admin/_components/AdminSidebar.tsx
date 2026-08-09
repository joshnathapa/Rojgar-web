"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutGrid,
    Building2,
    Briefcase,
    FileText,
    Users,
    BarChart3,
    LogOut,
} from "lucide-react";
import Logo from "@/app/_components/Logo";
import { handleLogout } from "@/lib/actions/auth-action";

type SidebarUser = {
    firstName?: string;
    username?: string;
    email?: string;
} | null;

const navItems = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutGrid },
    { href: "/admin/companies", label: "Companies", icon: Building2 },
    { href: "/admin/jobs", label: "Jobs", icon: Briefcase },
    { href: "/admin/applications", label: "Applications", icon: FileText },
    { href: "/admin/users", label: "Users", icon: Users },
    { href: "/admin/reports", label: "Reports", icon: BarChart3 },
];

export default function AdminSidebar({ user }: { user: SidebarUser }) {
    const pathname = usePathname();
    const isActive = (href: string) => pathname.startsWith(href);

    return (
        <aside className="hidden w-[260px] shrink-0 flex-col overflow-hidden border-r border-border bg-surface lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:h-screen">
            <div className="px-6 pt-8 pb-6">
                <Logo href="/admin/dashboard" />
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[1.5px] text-muted">
                    Recruitment Portal
                </p>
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
                            <Icon size={18} className={active ? "text-brand" : "text-muted"} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-border px-4 py-6">
                <form action={handleLogout}>
                    <button
                        type="submit"
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-danger transition-colors hover:bg-danger/5"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </form>
            </div>
        </aside>
    );
}
