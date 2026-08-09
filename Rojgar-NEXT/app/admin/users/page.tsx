import Link from "next/link";
import { UserPlus, Users2, Zap, BadgeCheck, Ban } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { getUsersForAdmin } from "@/lib/api/users";
import UserAvatar from "@/app/_components/UserAvatar";
import AdminTopbar from "../_components/AdminTopbar";
import UserStatusToggle from "./_components/UserStatusToggle";

export default async function AdminUsersPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; status?: string; search?: string }>;
}) {
    const params = await searchParams;
    const page = Number(params.page) || 1;
    const user = await getUserData();

    const result = await getUsersForAdmin({
        page,
        limit: 10,
        status: params.status,
        search: params.search,
    });
    const { users, counts } = result.data;
    const meta = result.meta;
    const totalPages = Math.max(1, Math.ceil(meta.total / meta.limit));

    const tabs = [
        { label: "All Users", value: "" },
        { label: "Active", value: "active" },
        { label: "Suspended", value: "suspended" },
    ];

    return (
        <>
            <AdminTopbar user={user} searchPlaceholder="Search directory..." />

            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h1 className="text-3xl font-bold text-ink">User Management</h1>
                        <p className="mt-1 text-sm text-body">
                            Directory of all active and suspended job seekers on Rojgar.
                        </p>
                    </div>
                    <Link
                        href="/admin/users/new"
                        className="flex h-11 items-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
                    >
                        <UserPlus size={16} />
                        Create User
                    </Link>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Total Users</p>
                            <Users2 size={18} className="text-brand" />
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{counts.total.toLocaleString()}</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Active Now</p>
                            <Zap size={18} className="text-brand" />
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{counts.active.toLocaleString()}</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Verified</p>
                            <BadgeCheck size={18} className="text-success" />
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{counts.active.toLocaleString()}</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Suspended</p>
                            <Ban size={18} className="text-danger" />
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{counts.suspended.toLocaleString()}</p>
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-surface">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
                        <div className="flex gap-2">
                            {tabs.map((tab) => (
                                <Link
                                    key={tab.value}
                                    href={`/admin/users${tab.value ? `?status=${tab.value}` : ""}`}
                                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                                        (params.status || "") === tab.value
                                            ? "bg-canvas-strong text-brand"
                                            : "text-body hover:bg-canvas"
                                    }`}
                                >
                                    {tab.label}
                                </Link>
                            ))}
                        </div>
                        <form action="/admin/users">
                            <input
                                type="text"
                                name="search"
                                defaultValue={params.search}
                                placeholder="Search by name or email..."
                                className="h-10 w-64 rounded-lg border border-border bg-surface-soft px-3 text-sm outline-none focus:border-brand"
                            />
                        </form>
                    </div>

                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-border text-xs font-semibold uppercase tracking-wide text-muted">
                                <th className="px-5 py-4">Full Name</th>
                                <th className="px-5 py-4">Username</th>
                                <th className="px-5 py-4">Email</th>
                                <th className="px-5 py-4">Phone</th>
                                <th className="px-5 py-4">Registered Date</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u: any) => (
                                <tr key={u._id} className="border-b border-border last:border-0">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <UserAvatar
                                                imageUrl={u.imageUrl}
                                                name={`${u.firstName || ""} ${u.lastName || ""}`.trim()}
                                                className="h-9 w-9 rounded-full text-xs"
                                            />
                                            <p className="font-semibold text-ink">
                                                {u.firstName} {u.lastName}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 text-body">@{u.username}</td>
                                    <td className="px-5 py-4 text-body">{u.email}</td>
                                    <td className="px-5 py-4 text-body">{u.phoneNumber || "—"}</td>
                                    <td className="px-5 py-4 text-body">
                                        {new Date(u.createdAt).toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "2-digit",
                                            year: "numeric",
                                        })}
                                    </td>
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                                                u.status === "active"
                                                    ? "bg-success/10 text-success"
                                                    : "bg-danger/10 text-danger"
                                            }`}
                                        >
                                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                            {u.status === "active" ? "Active" : "Suspended"}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <UserStatusToggle id={u._id} status={u.status} />
                                    </td>
                                </tr>
                            ))}
                            {users.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-5 py-10 text-center text-sm text-muted">
                                        No users match these filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    <div className="flex items-center justify-between p-4">
                        <p className="text-sm text-muted">
                            Showing {users.length} of {meta.total.toLocaleString()} users
                        </p>
                        <div className="flex gap-2">
                            <Link
                                href={`/admin/users?page=${Math.max(1, page - 1)}`}
                                className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-ink hover:bg-canvas"
                            >
                                Previous
                            </Link>
                            <span className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white">
                                {page}
                            </span>
                            <Link
                                href={`/admin/users?page=${Math.min(totalPages, page + 1)}`}
                                className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-ink hover:bg-canvas"
                            >
                                Next
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
