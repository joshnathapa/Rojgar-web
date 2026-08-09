import Link from "next/link";
import {
    Plus,
    PlusCircle,
    Building2,
    Briefcase,
    Users,
    FileText,
    TrendingUp,
    TrendingDown,
    ShieldCheck,
    Timer,
    UserPlus,
    FileCheck,
    Send,
    BadgeCheck,
} from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { getAdminDashboardStats } from "@/lib/api/admin-stats";
import { timeAgo } from "@/lib/format";
import AdminTopbar from "../_components/AdminTopbar";
import GrowthTrendsChart from "./_components/GrowthTrendsChart";

const activityIcon: Record<string, typeof UserPlus> = {
    user_registered: UserPlus,
    job_posted: FileText,
    application_submitted: Send,
    company_added: BadgeCheck,
};

function ChangeBadge({ value }: { value: number }) {
    const positive = value >= 0;
    const Icon = positive ? TrendingUp : TrendingDown;
    return (
        <span
            className={`flex items-center gap-1 text-xs font-semibold ${
                positive ? "text-success" : "text-danger"
            }`}
        >
            <Icon size={13} />
            {positive ? "+" : ""}
            {value}%
        </span>
    );
}

export default async function AdminDashboardPage() {
    const user = await getUserData();
    const stats = await getAdminDashboardStats();
    const { totals, changes, growthTrends, candidateSuccessRate, avgTimeToHireDays, recentActivity } =
        stats.data;
    const firstName = user?.firstName || "Admin";

    return (
        <>
            <AdminTopbar user={user} />

            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h1 className="text-3xl font-bold text-ink">Admin Dashboard - Rojgar</h1>
                        <p className="mt-1 text-sm text-body">
                            Welcome back, {firstName}. Here&apos;s what&apos;s happening today.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <Link
                            href="/admin/companies"
                            className="flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
                        >
                            <Plus size={16} />
                            Add Company
                        </Link>
                        <Link
                            href="/admin/jobs"
                            className="flex h-11 items-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
                        >
                            <PlusCircle size={16} />
                            Create Job
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="mb-4 flex items-start justify-between">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-canvas-strong text-brand">
                                <Building2 size={20} />
                            </span>
                            <ChangeBadge value={changes.totalCompanies} />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                            Total Companies
                        </p>
                        <p className="mt-1 text-2xl font-bold text-ink">
                            {totals.totalCompanies.toLocaleString()}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="mb-4 flex items-start justify-between">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-canvas-strong text-brand">
                                <Briefcase size={20} />
                            </span>
                            <ChangeBadge value={changes.activeJobs} />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                            Active Jobs
                        </p>
                        <p className="mt-1 text-2xl font-bold text-ink">
                            {totals.activeJobs.toLocaleString()}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="mb-4 flex items-start justify-between">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-warning/10 text-warning">
                                <Users size={20} />
                            </span>
                            <ChangeBadge value={changes.totalUsers} />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                            Total Users
                        </p>
                        <p className="mt-1 text-2xl font-bold text-ink">
                            {totals.totalUsers.toLocaleString()}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="mb-4 flex items-start justify-between">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-canvas-strong text-brand">
                                <FileText size={20} />
                            </span>
                            <ChangeBadge value={changes.totalApplications} />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                            Total Applications
                        </p>
                        <p className="mt-1 text-2xl font-bold text-ink">
                            {totals.totalApplications.toLocaleString()}
                        </p>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
                    <div className="rounded-2xl border border-border bg-surface p-6">
                        <h2 className="text-lg font-bold text-ink">Growth Trends</h2>
                        <p className="mb-4 text-sm text-muted">Monthly Job Postings vs Applications</p>
                        <GrowthTrendsChart jobs={growthTrends.jobs} applications={growthTrends.applications} />

                        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6">
                            <div className="flex items-center gap-3 rounded-xl bg-canvas p-4">
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand">
                                    <ShieldCheck size={20} />
                                </span>
                                <div>
                                    <p className="text-xl font-bold text-ink">{candidateSuccessRate}%</p>
                                    <p className="text-xs text-body">Candidate Success Rate</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 rounded-xl bg-canvas p-4">
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-warning/10 text-warning">
                                    <Timer size={20} />
                                </span>
                                <div>
                                    <p className="text-xl font-bold text-ink">{avgTimeToHireDays} Days</p>
                                    <p className="text-xs text-body">Avg. Time to Hire</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-border bg-surface p-6">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-ink">Recent Activity</h2>
                            <Link href="/admin/reports" className="text-sm font-semibold text-brand hover:underline">
                                View All
                            </Link>
                        </div>
                        <ul className="space-y-4">
                            {recentActivity.length === 0 && (
                                <li className="text-sm text-muted">No activity yet.</li>
                            )}
                            {recentActivity.map((item: any, i: number) => {
                                const Icon = activityIcon[item.type] || FileCheck;
                                return (
                                    <li key={i} className="flex gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-canvas-strong text-brand">
                                            <Icon size={16} />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-sm leading-snug text-ink">{item.title}</p>
                                            <p className="mt-1 text-xs text-muted">{timeAgo(item.time)}</p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}
