import Link from "next/link";
import { FileText, Eye, CalendarClock, TrendingUp } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { getApplicationsForAdmin } from "@/lib/api/applications";
import { getCompanies } from "@/lib/api/companies";
import { getJobsForAdmin } from "@/lib/api/jobs";
import AdminTopbar from "../_components/AdminTopbar";
import ApplicationStatusSelect from "./_components/ApplicationStatusSelect";
import ExportCsvButton from "./_components/ExportCsvButton";

export default async function AdminApplicationsPage({
    searchParams,
}: {
    searchParams: Promise<{
        page?: string;
        status?: string;
        search?: string;
        company?: string;
        jobTitle?: string;
    }>;
}) {
    const params = await searchParams;
    const page = Number(params.page) || 1;
    const user = await getUserData();

    const [result, companiesResult, jobsResult] = await Promise.all([
        getApplicationsForAdmin({
            page,
            limit: 10,
            status: params.status,
            search: params.search,
            company: params.company,
            jobTitle: params.jobTitle,
        }),
        getCompanies({ limit: 50 }),
        getJobsForAdmin({ limit: 50 }),
    ]);
    const { applications, stats } = result.data;
    const meta = result.meta;
    const totalPages = Math.max(1, Math.ceil(meta.total / meta.limit));
    const companies = companiesResult.data?.companies || [];
    const jobTitles: string[] = Array.from(
        new Set((jobsResult.data?.jobs || []).map((j: any) => j.title as string))
    );

    const pageHref = (p: number) => {
        const qs = new URLSearchParams();
        if (params.status) qs.set("status", params.status);
        if (params.search) qs.set("search", params.search);
        if (params.company) qs.set("company", params.company);
        if (params.jobTitle) qs.set("jobTitle", params.jobTitle);
        qs.set("page", String(p));
        return `/admin/applications?${qs.toString()}`;
    };

    return (
        <>
            <AdminTopbar
                user={user}
                searchPlaceholder="Search applications, candidates, or jobs..."
                rightSlot={<ExportCsvButton applications={applications} />}
            />

            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mb-2 flex items-center gap-2 text-sm text-muted">
                    <span>Recruitment</span>
                    <span>›</span>
                    <span className="font-semibold text-brand">Applications</span>
                </div>
                <h1 className="text-3xl font-bold text-ink">Application Management</h1>
                <p className="mt-1 text-sm text-body">
                    Review and manage candidate pipelines across all open positions.
                </p>

                <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-canvas-strong text-brand">
                                <FileText size={18} />
                            </span>
                        </div>
                        <p className="mt-3 text-2xl font-bold text-ink">{stats.totalApplied.toLocaleString()}</p>
                        <p className="text-xs text-muted">Total Applied</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-canvas-strong text-brand">
                                <Eye size={18} />
                            </span>
                        </div>
                        <p className="mt-3 text-2xl font-bold text-ink">{stats.inReview.toLocaleString()}</p>
                        <p className="text-xs text-muted">In Review — requires screening</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10 text-warning">
                                <CalendarClock size={18} />
                            </span>
                        </div>
                        <p className="mt-3 text-2xl font-bold text-ink">{stats.interviews.toLocaleString()}</p>
                        <p className="text-xs text-muted">Interviews scheduled</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success">
                                <TrendingUp size={18} />
                            </span>
                        </div>
                        <p className="mt-3 text-2xl font-bold text-ink">{stats.hireRate}%</p>
                        <p className="text-xs text-muted">Hire Rate</p>
                    </div>
                </div>

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4">
                    <form className="flex flex-wrap items-center gap-3" action="/admin/applications">
                        <select
                            name="company"
                            defaultValue={params.company || ""}
                            className="h-10 rounded-lg border border-border bg-surface-soft px-3 text-sm outline-none focus:border-brand"
                        >
                            <option value="">Company: All</option>
                            {companies.map((c: any) => (
                                <option key={c._id} value={c.name}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                        <select
                            name="status"
                            defaultValue={params.status || ""}
                            className="h-10 rounded-lg border border-border bg-surface-soft px-3 text-sm outline-none focus:border-brand"
                        >
                            <option value="">Status: All</option>
                            <option value="Applied">Applied</option>
                            <option value="Reviewing">Reviewing</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Interview">Interview</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Offer Received">Offer Received</option>
                            <option value="Hired">Hired</option>
                        </select>
                        <select
                            name="jobTitle"
                            defaultValue={params.jobTitle || ""}
                            className="h-10 rounded-lg border border-border bg-surface-soft px-3 text-sm outline-none focus:border-brand"
                        >
                            <option value="">Job Title: All</option>
                            {jobTitles.map((title) => (
                                <option key={title} value={title}>
                                    {title}
                                </option>
                            ))}
                        </select>
                        <input
                            type="text"
                            name="search"
                            defaultValue={params.search}
                            placeholder="Search candidate..."
                            className="h-10 w-56 rounded-lg border border-border bg-surface-soft px-3 text-sm outline-none focus:border-brand"
                        />
                        <button
                            type="submit"
                            className="h-10 rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
                        >
                            Filter
                        </button>
                    </form>
                    {(params.search || params.status || params.company || params.jobTitle) && (
                        <Link
                            href="/admin/applications"
                            className="text-sm font-semibold text-brand hover:underline"
                        >
                            Clear filters
                        </Link>
                    )}
                </div>

                <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-border text-xs font-semibold uppercase tracking-wide text-muted">
                                <th className="px-5 py-4">Applicant</th>
                                <th className="px-5 py-4">Job Title</th>
                                <th className="px-5 py-4">Company</th>
                                <th className="px-5 py-4">Applied Date</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4 text-right">Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {applications.map((app: any) => (
                                <tr key={app._id} className="border-b border-border last:border-0">
                                    <td className="px-5 py-4">
                                        <p className="font-semibold text-ink">
                                            {app.user?.firstName} {app.user?.lastName}
                                        </p>
                                        <p className="text-xs text-muted">{app.user?.email}</p>
                                    </td>
                                    <td className="px-5 py-4 text-body">{app.job?.title}</td>
                                    <td className="px-5 py-4 text-body">{app.job?.company}</td>
                                    <td className="px-5 py-4 text-body">
                                        {new Date(app.createdAt).toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "2-digit",
                                            year: "numeric",
                                        })}
                                    </td>
                                    <td className="px-5 py-4">
                                        <ApplicationStatusSelect id={app._id} status={app.status} />
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <Link
                                            href={`/admin/applications/${app._id}`}
                                            className="text-sm font-semibold text-brand hover:underline"
                                        >
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                            {applications.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-5 py-10 text-center text-sm text-muted">
                                        No applications yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    <div className="flex items-center justify-between p-4">
                        <p className="text-sm text-muted">
                            Showing {applications.length} of {meta.total.toLocaleString()} applications
                        </p>
                        <div className="flex gap-2">
                            <Link
                                href={pageHref(Math.max(1, page - 1))}
                                className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-ink hover:bg-canvas"
                            >
                                Previous
                            </Link>
                            <span className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white">
                                {page}
                            </span>
                            <Link
                                href={pageHref(Math.min(totalPages, page + 1))}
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
