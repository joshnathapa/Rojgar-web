import Link from "next/link";
import { ArrowLeft, Search, MapPin, Zap } from "lucide-react";
import { getJobs } from "@/lib/api/jobs";
import CompanyLogo from "@/app/_components/CompanyLogo";

const jobTypes = ["Full-time", "Contract", "Remote", "Internship"];

export default async function JobsPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; keyword?: string; location?: string; type?: string | string[] }>;
}) {
    const params = await searchParams;
    const page = Number(params.page) || 1;
    const typeParam = Array.isArray(params.type) ? params.type.join(",") : params.type;

    const result = await getJobs({
        page,
        limit: 10,
        keyword: params.keyword,
        location: params.location,
        type: typeParam,
    });
    const jobListings = result.data || [];
    const meta = result.meta;
    const totalPages = Math.max(1, Math.ceil((meta?.total || 0) / (meta?.limit || 10)));
    const selectedTypes = (typeParam || "").split(",").filter(Boolean);

    return (
        <div className="px-6 py-10 lg:px-10">
            <Link
                href="/dashboard"
                className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
                <ArrowLeft size={15} />
                Back to Dashboard
            </Link>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
                {/* Filters */}
                <form action="/jobs" className="h-fit rounded-2xl border border-border bg-surface p-6 lg:sticky lg:top-24">
                    <h2 className="mb-5 text-lg font-bold text-ink">Filters</h2>

                    <div className="mb-5">
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                            Search Keywords
                        </label>
                        <div className="relative">
                            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                            <input
                                type="text"
                                name="keyword"
                                defaultValue={params.keyword}
                                placeholder="Design, Engineering..."
                                className="h-11 w-full rounded-lg border border-border bg-surface-soft pl-9 pr-3 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-brand"
                            />
                        </div>
                    </div>

                    <div className="mb-6">
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-body">
                            Location
                        </label>
                        <div className="relative">
                            <MapPin size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                            <input
                                type="text"
                                name="location"
                                defaultValue={params.location}
                                placeholder="London, UK or Remote"
                                className="h-11 w-full rounded-lg border border-border bg-surface-soft pl-9 pr-3 text-sm text-ink placeholder:text-muted outline-none transition-colors focus:border-brand"
                            />
                        </div>
                    </div>

                    <div className="mb-6 border-t border-border pt-5">
                        <p className="mb-3 text-sm font-semibold text-ink">Job Type</p>
                        <div className="space-y-2.5">
                            {jobTypes.map((type) => (
                                <label key={type} className="flex items-center gap-2.5 text-sm text-body">
                                    <input
                                        type="checkbox"
                                        name="type"
                                        value={type}
                                        defaultChecked={selectedTypes.includes(type)}
                                        className="h-4 w-4 rounded border-border-strong text-brand focus:ring-brand"
                                    />
                                    {type}
                                </label>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="h-11 w-full rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
                    >
                        Apply Filters
                    </button>
                </form>

                {/* Listings */}
                <div>
                    <div className="mb-6 flex items-end justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-ink">Job Opportunities</h1>
                            <p className="mt-1 text-sm text-body">
                                Showing {meta?.total?.toLocaleString() || 0} available positions
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {jobListings.map((job: any) => (
                            <div
                                key={job._id}
                                className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="flex gap-4">
                                    <CompanyLogo
                                        logoUrl={job.companyId?.logoUrl}
                                        name={job.company}
                                        className="h-12 w-12 rounded-xl text-base"
                                    />
                                    <div>
                                        <h3 className="text-base font-bold text-ink">{job.title}</h3>
                                        <p className="mt-0.5 text-sm text-body">
                                            {job.company} {job.team && `• ${job.team}`}
                                        </p>
                                        <p className="mt-2 text-sm text-muted">
                                            {job.location} {job.salaryLabel && `· ${job.salaryLabel}`} · {job.type}
                                        </p>
                                        {job.skills?.length > 0 && (
                                            <div className="mt-2 flex gap-2">
                                                {job.skills.slice(0, 3).map((s: string) => (
                                                    <span
                                                        key={s}
                                                        className="rounded-full bg-canvas-strong px-2.5 py-1 text-xs font-semibold text-brand"
                                                    >
                                                        {s}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        {job.urgent && (
                                            <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-warning">
                                                <Zap size={13} />
                                                Urgent Hiring
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                                    <Link
                                        href={`/jobs/${job._id}`}
                                        className="flex h-10 items-center justify-center rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                        {jobListings.length === 0 && (
                            <p className="rounded-2xl border border-border bg-surface p-10 text-center text-sm text-muted">
                                No jobs match these filters yet.
                            </p>
                        )}
                    </div>

                    {totalPages > 1 && (
                        <div className="mt-8 flex items-center justify-center gap-2">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                                <Link
                                    key={p}
                                    href={`/jobs?page=${p}`}
                                    className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
                                        p === page
                                            ? "bg-brand text-white"
                                            : "border border-border bg-surface text-ink hover:bg-canvas"
                                    }`}
                                >
                                    {p}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
