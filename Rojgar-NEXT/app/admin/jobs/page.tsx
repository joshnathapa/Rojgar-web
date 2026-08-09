import Link from "next/link";
import { Plus, ListFilter, Download, Grid3x3, Users } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { getJobsForAdmin } from "@/lib/api/jobs";
import { getCompanies } from "@/lib/api/companies";
import { formatDeadline } from "@/lib/format";
import AdminTopbar from "../_components/AdminTopbar";

const statusStyles: Record<string, string> = {
    Published: "bg-success/10 text-success",
    Draft: "bg-canvas text-muted",
    Closed: "bg-danger/10 text-danger",
};

export default async function AdminJobsPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; status?: string; keyword?: string; company?: string }>;
}) {
    const params = await searchParams;
    const page = Number(params.page) || 1;
    const user = await getUserData();

    const [result, companiesResult] = await Promise.all([
        getJobsForAdmin({
            page,
            limit: 10,
            status: params.status,
            keyword: params.keyword,
            company: params.company,
        }),
        getCompanies({ limit: 50 }),
    ]);
    const { jobs, counts } = result.data;
    const meta = result.meta;
    const totalPages = Math.max(1, Math.ceil(meta.total / meta.limit));
    const companies = companiesResult.data?.companies || [];

    return (
        <>
            <AdminTopbar
                user={user}
                searchPlaceholder="Search job title, company or applicants..."
                rightSlot={
                    <Link
                        href="/admin/jobs/new"
                        className="flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
                    >
                        <Plus size={16} />
                        Create Job
                    </Link>
                }
            />

            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h1 className="text-3xl font-bold text-ink">Job Management - Rojgar</h1>
                        <p className="mt-1 text-sm text-body">
                            Oversee all recruitment activities, manage job lifecycles, and track applicant metrics.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <div className="rounded-xl border border-border bg-surface px-4 py-2 text-center">
                            <p className="text-xs text-muted">Active Jobs</p>
                            <p className="text-lg font-bold text-ink">{counts.active}</p>
                        </div>
                        <div className="rounded-xl border border-border bg-surface px-4 py-2 text-center">
                            <p className="text-xs text-muted">Drafts</p>
                            <p className="text-lg font-bold text-ink">{counts.drafts}</p>
                        </div>
                        <div className="rounded-xl border border-border bg-surface px-4 py-2 text-center">
                            <p className="text-xs text-muted">Total Apps</p>
                            <p className="text-lg font-bold text-warning">{counts.totalApplications}</p>
                        </div>
                    </div>
                </div>

                <div className="mb-4 flex items-center justify-between rounded-2xl border border-border bg-surface p-4">
                    <form className="flex items-center gap-3" action="/admin/jobs">
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-muted">
                            <ListFilter size={16} />
                            Filters:
                        </span>
                        <select
                            name="status"
                            defaultValue={params.status || ""}
                            className="h-10 rounded-lg border border-border bg-surface-soft px-3 text-sm outline-none focus:border-brand"
                        >
                            <option value="">Status: All</option>
                            <option value="Published">Published</option>
                            <option value="Draft">Draft</option>
                            <option value="Closed">Closed</option>
                        </select>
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
                        <input
                            type="text"
                            name="keyword"
                            defaultValue={params.keyword}
                            placeholder="Search title or company..."
                            className="h-10 w-64 rounded-lg border border-border bg-surface-soft px-3 text-sm outline-none focus:border-brand"
                        />
                    </form>
                    <div className="flex gap-2">
                        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-body hover:bg-canvas">
                            <Download size={16} />
                        </button>
                        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-body hover:bg-canvas">
                            <Grid3x3 size={16} />
                        </button>
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-border text-xs font-semibold uppercase tracking-wide text-muted">
                                <th className="px-5 py-4">Job Title</th>
                                <th className="px-5 py-4">Company</th>
                                <th className="px-5 py-4">Location</th>
                                <th className="px-5 py-4">Employment Type</th>
                                <th className="px-5 py-4">Salary</th>
                                <th className="px-5 py-4">Deadline</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4 text-right">Applicants</th>
                            </tr>
                        </thead>
                        <tbody>
                            {jobs.map((job: any) => (
                                <tr key={job._id} className="border-b border-border last:border-0">
                                    <td className="px-5 py-4">
                                        <Link
                                            href={`/admin/jobs/${job._id}`}
                                            className="font-semibold text-brand hover:underline"
                                        >
                                            {job.title}
                                        </Link>
                                        {job.department && (
                                            <p className="text-xs text-muted">{job.department}</p>
                                        )}
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-canvas-strong text-xs font-bold text-brand">
                                                {job.company?.charAt(0)}
                                            </span>
                                            {job.company}
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 text-body">{job.location}</td>
                                    <td className="px-5 py-4 text-body">{job.type}</td>
                                    <td className="px-5 py-4 text-body">
                                        {job.salaryLabel ||
                                            (job.salaryMin && job.salaryMax
                                                ? `$${job.salaryMin / 1000}k - $${job.salaryMax / 1000}k`
                                                : "—")}
                                    </td>
                                    <td className="px-5 py-4 text-body">{formatDeadline(job.deadline)}</td>
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                                                statusStyles[job.status] || statusStyles.Draft
                                            }`}
                                        >
                                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                            {job.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <Link
                                            href={`/admin/applications?company=${encodeURIComponent(job.company)}`}
                                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                                        >
                                            <Users size={14} />
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                            {jobs.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="px-5 py-10 text-center text-sm text-muted">
                                        No jobs match these filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    <div className="flex items-center justify-between p-4">
                        <p className="text-sm text-muted">
                            Showing {jobs.length} of {meta.total} jobs
                        </p>
                        <div className="flex gap-2">
                            <Link
                                href={`/admin/jobs?page=${Math.max(1, page - 1)}`}
                                className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-ink hover:bg-canvas"
                            >
                                Previous
                            </Link>
                            <span className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white">
                                {page}
                            </span>
                            <Link
                                href={`/admin/jobs?page=${Math.min(totalPages, page + 1)}`}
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
