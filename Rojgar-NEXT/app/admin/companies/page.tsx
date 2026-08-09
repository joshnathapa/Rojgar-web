import Link from "next/link";
import { Plus, Building2, ShieldCheck, MessageCircleWarning, TrendingUp, ExternalLink } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { getCompanies } from "@/lib/api/companies";
import { assetUrl } from "@/lib/asset-url";
import AdminTopbar from "../_components/AdminTopbar";

const statusStyles: Record<string, string> = {
    Active: "bg-success/10 text-success",
    Inactive: "bg-canvas text-muted",
    Pending: "bg-warning/10 text-warning",
};

export default async function CompaniesPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; search?: string; status?: string }>;
}) {
    const params = await searchParams;
    const page = Number(params.page) || 1;
    const user = await getUserData();

    const result = await getCompanies({ page, limit: 10, search: params.search, status: params.status });
    const { companies, counts } = result.data;
    const meta = result.meta;
    const totalPages = Math.max(1, Math.ceil(meta.total / meta.limit));
    const growthRate = counts.total ? Number(((counts.active / counts.total) * 100).toFixed(1)) : 0;

    return (
        <>
            <AdminTopbar user={user} searchPlaceholder="Search companies, industries, or status..." />

            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mb-2 flex items-center gap-2 text-sm text-muted">
                    <span>Rojgar Hub</span>
                    <span>›</span>
                    <span className="font-semibold text-brand">Company Management</span>
                </div>

                <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h1 className="text-3xl font-bold text-ink">Company Management</h1>
                        <p className="mt-1 text-sm text-body">
                            Manage and monitor partner organizations and their recruitment parameters.
                        </p>
                    </div>
                    <Link
                        href="/admin/companies/new"
                        className="flex h-11 items-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
                    >
                        <Plus size={16} />
                        Add Company
                    </Link>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted">Total Companies</p>
                            <Building2 size={18} className="text-brand" />
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{counts.total.toLocaleString()}</p>
                        <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-success">
                            <TrendingUp size={12} />
                            Growing partner base
                        </p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted">Active Partners</p>
                            <ShieldCheck size={18} className="text-success" />
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{counts.active.toLocaleString()}</p>
                        <p className="mt-1 text-xs text-muted">{growthRate}% of total base</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted">Pending Approval</p>
                            <MessageCircleWarning size={18} className="text-warning" />
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{counts.pending.toLocaleString()}</p>
                        <p className="mt-1 text-xs font-semibold text-warning">
                            {counts.pending > 0 ? "Requires review" : "All clear"}
                        </p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted">Active Rate</p>
                            <TrendingUp size={18} className="text-brand" />
                        </div>
                        <p className="mt-2 text-2xl font-bold text-ink">{growthRate}%</p>
                        <p className="mt-1 text-xs text-muted">of registered companies</p>
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-surface">
                    <div className="flex items-center justify-between border-b border-border p-4">
                        <form className="flex gap-2" action="/admin/companies">
                            <input
                                type="text"
                                name="search"
                                defaultValue={params.search}
                                placeholder="Filter by name or industry..."
                                className="h-10 w-64 rounded-lg border border-border bg-surface-soft px-3 text-sm outline-none focus:border-brand"
                            />
                        </form>
                        <p className="text-sm text-muted">
                            Displaying {companies.length} of {meta.total.toLocaleString()} companies
                        </p>
                    </div>

                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-border text-xs font-semibold uppercase tracking-wide text-muted">
                                <th className="px-5 py-4">Company</th>
                                <th className="px-5 py-4">Industry</th>
                                <th className="px-5 py-4">Contact Info</th>
                                <th className="px-5 py-4">Website</th>
                                <th className="px-5 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {companies.map((company: any) => (
                                <tr key={company._id} className="border-b border-border last:border-0">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            {company.logoUrl ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img
                                                    src={assetUrl(company.logoUrl) || undefined}
                                                    alt={`${company.name} logo`}
                                                    className="h-9 w-9 shrink-0 rounded-lg object-cover"
                                                />
                                            ) : (
                                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-canvas-strong text-xs font-bold text-brand">
                                                    {company.name?.charAt(0)}
                                                </span>
                                            )}
                                            <div>
                                                <p className="font-semibold text-ink">{company.name}</p>
                                                <p className="text-xs text-muted">ID: {company.code}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="rounded-full bg-canvas-strong px-2.5 py-1 text-xs font-semibold text-brand">
                                            {company.industry}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-body">
                                        <p>{company.contactEmail}</p>
                                        {company.contactPhone && <p>{company.contactPhone}</p>}
                                    </td>
                                    <td className="px-5 py-4">
                                        {company.website ? (
                                            <a
                                                href={
                                                    company.website.startsWith("http")
                                                        ? company.website
                                                        : `https://${company.website}`
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex items-center gap-1 text-brand hover:underline"
                                            >
                                                {company.website}
                                                <ExternalLink size={12} />
                                            </a>
                                        ) : (
                                            <span className="text-muted">—</span>
                                        )}
                                    </td>
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                                                statusStyles[company.status] || statusStyles.Pending
                                            }`}
                                        >
                                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                            {company.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {companies.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-5 py-10 text-center text-sm text-muted">
                                        No companies yet — add your first partner organization.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    <div className="flex items-center justify-between p-4">
                        <Link
                            href={`/admin/companies?page=${Math.max(1, page - 1)}`}
                            className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-canvas"
                        >
                            Previous
                        </Link>
                        <span className="text-sm text-muted">
                            Page {page} of {totalPages}
                        </span>
                        <Link
                            href={`/admin/companies?page=${Math.min(totalPages, page + 1)}`}
                            className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-canvas"
                        >
                            Next
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
