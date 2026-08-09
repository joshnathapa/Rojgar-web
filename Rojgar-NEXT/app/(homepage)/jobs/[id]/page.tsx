import Link from "next/link";
import {
    ArrowLeft,
    Building2,
    MapPin,
    ExternalLink,
    CalendarDays,
    Hourglass,
    Users,
    Briefcase,
    CheckCircle2,
    MapPinned,
    Bookmark,
} from "lucide-react";
import { getJobById, getJobs } from "@/lib/api/jobs";
import CompanyLogo from "@/app/_components/CompanyLogo";
import ShareRole from "./_components/ShareRole";
import SaveJobButton from "./_components/SaveJobButton";

export default async function JobDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const result = await getJobById(id);
    const job = result.data;

    const similarResult = await getJobs({ type: job.type, limit: 3 }).catch(() => ({ data: [] }));
    const similarRoles = (similarResult.data || []).filter((j: any) => j._id !== job._id).slice(0, 2);

    const deadline = job.deadline
        ? new Date(job.deadline).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
        : "—";
    const posted = new Date(job.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
    });

    return (
        <div className="px-6 py-8 lg:px-10">
            <div className="mb-6 flex items-center gap-2 text-sm text-muted">
                <Link href="/jobs" className="flex items-center gap-1.5 hover:text-ink">
                    <ArrowLeft size={15} />
                    Back to Search
                </Link>
                {job.category && (
                    <>
                        <span>/</span>
                        <span>{job.category}</span>
                    </>
                )}
                <span>/</span>
                <span className="font-semibold text-brand">Job Details</span>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
                <div>
                    <div className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-7 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex gap-4">
                            <CompanyLogo
                                logoUrl={job.companyId?.logoUrl}
                                name={job.company}
                                className="h-16 w-16 rounded-xl text-xl"
                            />
                            <div>
                                <h1 className="text-2xl font-bold text-ink sm:text-3xl">{job.title}</h1>
                                <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-body">
                                    <span className="flex items-center gap-1.5">
                                        <Building2 size={15} />
                                        {job.company}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <MapPin size={15} />
                                        {job.location}
                                    </span>
                                </p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    <span className="rounded-full bg-canvas-strong px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">
                                        {job.type}
                                    </span>
                                    {job.skills?.slice(0, 2).map((s: string) => (
                                        <span
                                            key={s}
                                            className="rounded-full bg-canvas px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink"
                                        >
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex shrink-0 flex-col items-end gap-3 sm:text-right">
                            {job.salaryLabel && (
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                                        Offered Salary
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-ink">{job.salaryLabel}</p>
                                </div>
                            )}
                            <div className="flex gap-2">
                                <SaveJobButton jobId={job._id} />
                                <Link
                                    href={`/jobs/${job._id}/apply`}
                                    className="flex h-11 items-center justify-center gap-2 rounded-lg bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
                                >
                                    Apply Now
                                    <ExternalLink size={15} />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 rounded-2xl border border-border bg-surface p-7">
                        {job.description && (
                            <>
                                <h2 className="text-xl font-bold text-ink">About the Role</h2>
                                <div className="mt-4 space-y-4 text-sm leading-relaxed text-body">
                                    {job.about?.length > 0 ? (
                                        job.about.map((p: string, i: number) => <p key={i}>{p}</p>)
                                    ) : (
                                        <p>{job.description}</p>
                                    )}
                                </div>
                                <hr className="my-6 border-border" />
                            </>
                        )}

                        {job.requirements?.length > 0 && (
                            <>
                                <h2 className="text-xl font-bold text-ink">Key Requirements</h2>
                                <ul className="mt-4 space-y-4">
                                    {job.requirements.map((req: string, i: number) => (
                                        <li key={i} className="flex gap-3 text-sm leading-relaxed text-body">
                                            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand" />
                                            {req}
                                        </li>
                                    ))}
                                </ul>
                                <hr className="my-6 border-border" />
                            </>
                        )}

                        {job.benefits?.length > 0 && (
                            <>
                                <h2 className="text-xl font-bold text-ink">Benefits &amp; Perks</h2>
                                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    {job.benefits.map((b: any, i: number) => (
                                        <div key={i} className="rounded-xl bg-canvas p-4">
                                            <p className="text-sm font-bold text-ink">{b.title}</p>
                                            <p className="mt-0.5 text-sm text-body">{b.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {!job.description && !job.requirements?.length && !job.benefits?.length && (
                            <p className="text-sm text-muted">No additional details provided for this role yet.</p>
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="rounded-2xl border border-border bg-surface p-6">
                        <h2 className="text-base font-bold text-ink">Job Overview</h2>
                        <ul className="mt-4 space-y-4">
                            <OverviewRow icon={CalendarDays} label="Date Posted" value={posted} />
                            <OverviewRow icon={Hourglass} label="Deadline" value={deadline} />
                            <OverviewRow
                                icon={Users}
                                label="Open Positions"
                                value={String(job.openPositions || 1).padStart(2, "0") + " Seats"}
                            />
                            <OverviewRow icon={Briefcase} label="Job Type" value={job.type} />
                        </ul>

                        <hr className="my-5 border-border" />
                        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
                            Share this role
                        </p>
                        <ShareRole />
                    </div>

                    {job.address && (
                        <div className="rounded-2xl border border-border bg-surface p-6">
                            <h2 className="text-base font-bold text-ink">Location</h2>
                            <div className="mt-4 flex aspect-[4/3] items-center justify-center rounded-xl bg-canvas-strong">
                                <MapPinned size={32} className="text-brand" />
                            </div>
                            <p className="mt-3 text-sm text-body">{job.address}</p>
                        </div>
                    )}

                    {similarRoles.length > 0 && (
                        <div className="rounded-2xl border border-border bg-surface p-6">
                            <div className="mb-3 flex items-center justify-between">
                                <h2 className="text-base font-bold text-ink">Similar Roles</h2>
                                <Link href="/jobs" className="text-sm font-semibold text-brand hover:underline">
                                    View All
                                </Link>
                            </div>
                            <ul className="space-y-3">
                                {similarRoles.map((role: any) => (
                                    <li key={role._id} className="flex items-center gap-3 rounded-xl border border-border p-3">
                                        <CompanyLogo
                                            logoUrl={role.companyId?.logoUrl}
                                            name={role.company}
                                            className="h-10 w-10 rounded-lg text-sm"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <Link
                                                href={`/jobs/${role._id}`}
                                                className="truncate text-sm font-semibold text-ink hover:text-brand"
                                            >
                                                {role.title}
                                            </Link>
                                            <p className="truncate text-xs text-muted">
                                                {role.company} {role.salaryLabel && `• ${role.salaryLabel}`}
                                            </p>
                                        </div>
                                        <Bookmark size={16} className="shrink-0 text-muted" />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function OverviewRow({
    icon: Icon,
    label,
    value,
}: {
    icon: typeof CalendarDays;
    label: string;
    value: string;
}) {
    return (
        <li className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-canvas text-body">
                <Icon size={18} />
            </span>
            <div>
                <p className="text-xs text-muted">{label}</p>
                <p className="text-sm font-bold text-ink">{value}</p>
            </div>
        </li>
    );
}
