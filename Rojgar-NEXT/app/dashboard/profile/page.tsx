import Link from "next/link";
import { Pencil, FileText, Eye, ChevronRight } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { whoami } from "@/lib/api/user";
import { getSavedJobs } from "@/lib/api/saved";
import { getMyApplications } from "@/lib/api/applications";
import CompanyLogo from "@/app/_components/CompanyLogo";
import UserAvatar from "@/app/_components/UserAvatar";
import DashboardTopbar from "../_components/DashboardTopbar";

export default async function ProfilePage() {
    const sessionUser = await getUserData();

    const [whoamiResult, savedResult, applicationsResult] = await Promise.all([
        whoami(),
        getSavedJobs(),
        getMyApplications().catch(() => ({ data: { stats: { total: 0 }, applications: [] } })),
    ]);

    const user = whoamiResult.data;
    const savedJobs = savedResult.data || [];
    const { stats, applications } = applicationsResult.data;
    const interviewCount = applications.filter((a: any) =>
        ["Shortlisted", "Interview"].includes(a.status)
    ).length;

    const displayName = [user.firstName, user.lastName].filter(Boolean).join(" ") || user.username;
    const hasResume = Boolean(user.resume?.summary || user.resume?.experience?.length);

    // rough profile-completeness estimate from what's actually filled in
    const fields = [user.phoneNumber, user.imageUrl, user.resume?.summary, user.resume?.experience?.length, user.resume?.skills?.length];
    const profileStrength = Math.round((fields.filter(Boolean).length / fields.length) * 100);

    return (
        <>
            <DashboardTopbar user={sessionUser} hasNotification={false} />

            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-surface p-7 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-5">
                        <UserAvatar
                            imageUrl={user.imageUrl}
                            name={displayName}
                            className="h-20 w-20 rounded-full text-2xl"
                        />
                        <div>
                            <h1 className="text-2xl font-bold text-ink">{displayName}</h1>
                            <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-body">
                                <span>{user.email}</span>
                                {user.phoneNumber && <span>{user.phoneNumber}</span>}
                            </p>
                            {user.resume?.location && (
                                <p className="mt-1 text-sm text-muted">{user.resume.location}</p>
                            )}
                        </div>
                    </div>
                    <Link
                        href="/dashboard/profile/edit"
                        className="flex h-11 shrink-0 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
                    >
                        <Pencil size={16} />
                        Edit Profile
                    </Link>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-border bg-surface p-6">
                            <h2 className="text-base font-bold text-ink">Application Progress</h2>
                            <div className="mt-4">
                                <div className="mb-2 flex items-center justify-between text-sm">
                                    <span className="text-body">Profile Strength</span>
                                    <span className="font-semibold text-ink">{profileStrength}%</span>
                                </div>
                                <div className="h-2 w-full overflow-hidden rounded-full bg-canvas">
                                    <div
                                        className="h-full rounded-full bg-brand"
                                        style={{ width: `${profileStrength}%` }}
                                    />
                                </div>
                            </div>
                            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-5">
                                <div>
                                    <p className="text-2xl font-bold text-ink">{stats.total}</p>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                                        Applications
                                    </p>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-ink">{interviewCount}</p>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                                        Interviews
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-border bg-surface p-6">
                            <h2 className="text-base font-bold text-ink">Quick Links</h2>
                            <div className="mt-3 space-y-1">
                                <Link
                                    href="/dashboard/profile/resume"
                                    className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium text-body transition-colors hover:bg-canvas hover:text-ink"
                                >
                                    <FileText size={17} />
                                    <span className="flex-1">
                                        {hasResume ? "My Resume" : "Build your resume"}
                                    </span>
                                    <ChevronRight size={16} className="text-muted" />
                                </Link>
                                <Link
                                    href="/dashboard/saved"
                                    className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium text-body transition-colors hover:bg-canvas hover:text-ink"
                                >
                                    <Eye size={17} />
                                    <span className="flex-1">Saved jobs</span>
                                    <ChevronRight size={16} className="text-muted" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="mb-4 flex items-end justify-between">
                            <h2 className="text-lg font-bold text-ink">Saved Jobs</h2>
                            <Link
                                href="/dashboard/saved"
                                className="text-sm font-semibold text-brand hover:underline"
                            >
                                View All
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {savedJobs.slice(0, 2).map((saved: any) => {
                                const job = saved.job;
                                if (!job) return null;
                                return (
                                    <Link
                                        href={`/jobs/${job._id}`}
                                        key={saved._id}
                                        className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-brand"
                                    >
                                        <CompanyLogo logoUrl={job.companyId?.logoUrl} name={job.company} />
                                        <h3 className="mt-3 font-bold text-ink">{job.title}</h3>
                                        <p className="mt-1 text-sm text-body">
                                            {job.company} • {job.location}
                                        </p>
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            <span className="rounded-full bg-canvas-strong px-3 py-1 text-xs font-semibold text-brand">
                                                {job.type}
                                            </span>
                                            {job.salaryLabel && (
                                                <span className="rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-ink">
                                                    {job.salaryLabel}
                                                </span>
                                            )}
                                        </div>
                                    </Link>
                                );
                            })}
                            {savedJobs.length === 0 && (
                                <p className="text-sm text-muted">No saved jobs yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
