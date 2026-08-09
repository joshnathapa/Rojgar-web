import Link from "next/link";
import {
    FileText,
    Eye,
    ArrowRight,
    Rocket,
    MessageSquare,
    CalendarClock,
    ClipboardCheck,
    Send,
} from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { getJobs } from "@/lib/api/jobs";
import { getMyApplications } from "@/lib/api/applications";
import { timeAgo } from "@/lib/format";
import CompanyLogo from "@/app/_components/CompanyLogo";
import DashboardTopbar from "./_components/DashboardTopbar";

const activityIcon: Record<string, typeof Eye> = {
    Applied: Send,
    Reviewing: Eye,
    Shortlisted: ClipboardCheck,
    Interview: MessageSquare,
    Rejected: ClipboardCheck,
    "Offer Received": ClipboardCheck,
    Hired: ClipboardCheck,
};

const activityTint: Record<string, string> = {
    Applied: "bg-canvas-strong text-brand",
    Reviewing: "bg-warning/10 text-warning",
    Shortlisted: "bg-success/10 text-success",
    Interview: "bg-accent/10 text-accent",
    Rejected: "bg-danger/10 text-danger",
    "Offer Received": "bg-success/10 text-success",
    Hired: "bg-brand/10 text-brand",
};

export default async function DashboardPage() {
    const user = await getUserData();
    const firstName = user?.firstName || user?.username || "there";

    const [jobsResult, applicationsResult] = await Promise.all([
        getJobs({ limit: 4 }),
        getMyApplications().catch(() => ({ data: { applications: [], stats: { total: 0 } } })),
    ]);

    const recommendedJobs = jobsResult.data || [];
    const { applications, stats } = applicationsResult.data;
    const recentApplications = [...applications]
        .sort((a: any, b: any) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
        .slice(0, 4);

    return (
        <>
            <DashboardTopbar user={user} />

            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr_1fr]">
                    <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-7">
                        <Rocket
                            size={140}
                            strokeWidth={1}
                            className="pointer-events-none absolute -right-4 -top-4 text-canvas-strong"
                        />
                        <p className="relative text-lg font-bold text-ink">
                            Welcome back, {firstName}!
                        </p>
                        <p className="relative mt-2 max-w-sm text-sm leading-relaxed text-body">
                            {recommendedJobs.length > 0
                                ? `You have ${recommendedJobs.length} new job recommendations based on your profile.`
                                : "Complete your profile to start getting job recommendations."}
                        </p>
                        <Link
                            href="/dashboard/profile/resume/edit"
                            className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                        >
                            Complete your profile
                            <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface p-7 text-center">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-canvas-strong text-brand">
                            <FileText size={20} />
                        </span>
                        <p className="text-3xl font-bold text-ink">{stats.total}</p>
                        <p className="text-sm text-body">Active Applications</p>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface p-7 text-center">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-success/10 text-success">
                            <Eye size={20} />
                        </span>
                        <p className="text-3xl font-bold text-ink">{stats.offers ?? 0}</p>
                        <p className="text-sm text-body">Offers &amp; Hires</p>
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
                    <div>
                        <div className="mb-4 flex items-end justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-ink">Recommended for You</h2>
                                <p className="text-sm text-muted">
                                    Fresh openings that match your experience
                                </p>
                            </div>
                            <Link
                                href="/jobs"
                                className="text-sm font-semibold text-brand hover:underline"
                            >
                                View All
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {recommendedJobs.map((job: any) => (
                                <Link
                                    key={job._id}
                                    href={`/jobs/${job._id}`}
                                    className="flex flex-col rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-brand"
                                >
                                    <div className="mb-4 flex items-start justify-between">
                                        <CompanyLogo
                                            logoUrl={job.companyId?.logoUrl}
                                            name={job.company}
                                        />
                                        <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-success">
                                            {job.type}
                                        </span>
                                    </div>
                                    <h3 className="text-base font-bold text-ink">{job.title}</h3>
                                    <p className="mt-1 text-sm text-body">
                                        {job.company} • {job.location}
                                    </p>
                                    <p className="mt-3 text-sm font-semibold text-ink">
                                        {job.salaryLabel || "Salary not disclosed"}
                                    </p>
                                    <span className="mt-4 flex h-10 w-full items-center justify-center rounded-lg bg-canvas text-sm font-semibold text-ink transition-colors hover:bg-canvas-strong">
                                        View Details
                                    </span>
                                </Link>
                            ))}
                            {recommendedJobs.length === 0 && (
                                <p className="text-sm text-muted">No open roles right now — check back soon.</p>
                            )}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <h2 className="text-lg font-bold text-ink">Recent Activity</h2>
                        <p className="mb-4 text-sm text-muted">Track your application status</p>

                        <ul className="space-y-4">
                            {recentApplications.length === 0 && (
                                <li className="text-sm text-muted">
                                    No applications yet — browse jobs to get started.
                                </li>
                            )}
                            {recentApplications.map((app: any) => {
                                const Icon = activityIcon[app.status] || Send;
                                return (
                                    <li key={app._id} className="flex gap-3">
                                        <span
                                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${activityTint[app.status] || activityTint.Applied
                                                }`}
                                        >
                                            <Icon size={16} />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-ink">
                                                {app.status}
                                            </p>
                                            <p className="text-sm leading-snug text-body">
                                                {app.job?.title} at {app.job?.company}
                                            </p>
                                            <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                                                <CalendarClock size={12} />
                                                {timeAgo(app.updatedAt)}
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>

                        <Link
                            href="/dashboard/applications"
                            className="mt-5 block w-full text-center text-sm font-semibold text-brand hover:underline"
                        >
                            View All Activity
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
