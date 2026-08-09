import { TrendingUp, TrendingDown, Briefcase, FileText } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { getAdminReportsStats } from "@/lib/api/admin-stats";
import AdminTopbar from "../_components/AdminTopbar";
import MonthlyApplicationsChart from "./_components/MonthlyApplicationsChart";
import MonthlyJobTrendsChart from "./_components/MonthlyJobTrendsChart";

export default async function AdminReportsPage() {
    const user = await getUserData();
    const result = await getAdminReportsStats();
    const {
        hiringRate,
        dropOffRate,
        activeJobs,
        newJobsThisWeek,
        totalApplications,
        applicationsChange,
        monthlyApplications,
        hiringSources,
        monthlyJobTrends,
        topHiringPartners,
    } = result.data;

    return (
        <>
            <AdminTopbar user={user} searchPlaceholder="Search analytics, reports, or partners..." />

            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <h1 className="text-3xl font-bold text-ink">Platform Analytics</h1>
                <p className="mt-1 max-w-2xl text-sm text-body">
                    Comprehensive performance overview for Rojgar. Track recruitment throughput, partnership
                    engagement, and conversion metrics in real-time.
                </p>

                <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted">Hiring Rate</p>
                            <span className="flex items-center gap-1 text-xs font-semibold text-success">
                                <TrendingUp size={12} />
                            </span>
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{hiringRate}%</p>
                        <p className="mt-1 text-xs text-muted">Target: 30% for Q4</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted">Drop-off Rate</p>
                            <span className="flex items-center gap-1 text-xs font-semibold text-danger">
                                <TrendingDown size={12} />
                            </span>
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{dropOffRate}%</p>
                        <p className="mt-1 text-xs text-muted">Share of applications rejected</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted">Active Jobs</p>
                            <Briefcase size={16} className="text-brand" />
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{activeJobs.toLocaleString()}</p>
                        <p className="mt-1 text-xs text-muted">{newJobsThisWeek} new this week</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted">Applications</p>
                            <FileText size={16} className="text-brand" />
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{totalApplications.toLocaleString()}</p>
                        <p
                            className={`mt-1 text-xs font-semibold ${
                                applicationsChange >= 0 ? "text-success" : "text-danger"
                            }`}
                        >
                            {applicationsChange >= 0 ? "+" : ""}
                            {applicationsChange}% vs last month
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
                    <div className="rounded-2xl border border-border bg-surface p-6">
                        <h2 className="text-lg font-bold text-ink">Monthly Applications</h2>
                        <p className="mb-4 text-sm text-muted">Application volume over the last 6 months</p>
                        <MonthlyApplicationsChart data={monthlyApplications} />
                    </div>

                    <div className="rounded-2xl border border-border bg-surface p-6">
                        <h2 className="mb-4 text-lg font-bold text-ink">Hiring Sources</h2>
                        <div className="space-y-4">
                            {hiringSources.length === 0 && (
                                <p className="text-sm text-muted">No application sources recorded yet.</p>
                            )}
                            {hiringSources.map((s: any) => (
                                <div key={s.source}>
                                    <div className="mb-1 flex items-center justify-between text-sm">
                                        <span className="text-ink">{s.source}</span>
                                        <span className="font-semibold text-ink">{s.percent}%</span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-canvas">
                                        <div
                                            className="h-full rounded-full bg-brand"
                                            style={{ width: `${s.percent}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
                    <div className="rounded-2xl border border-border bg-surface p-6">
                        <h2 className="text-lg font-bold text-ink">Monthly Job Trends</h2>
                        <p className="mb-4 text-sm text-muted">New postings vs closed roles</p>
                        <MonthlyJobTrendsChart newJobs={monthlyJobTrends.new} closedJobs={monthlyJobTrends.closed} />
                    </div>

                    <div className="rounded-2xl border border-border bg-surface p-6">
                        <h2 className="mb-4 text-lg font-bold text-ink">Top Hiring Partners</h2>
                        <ul className="space-y-3">
                            {topHiringPartners.length === 0 && (
                                <li className="text-sm text-muted">No hires recorded yet.</li>
                            )}
                            {topHiringPartners.map((p: any) => (
                                <li key={p.company} className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-canvas-strong text-sm font-bold text-brand">
                                        {p.company?.charAt(0)}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-ink">{p.company}</p>
                                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                                            {p.tier}
                                        </p>
                                    </div>
                                    <span className="text-sm font-bold text-ink">{p.hires} Hires</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}
