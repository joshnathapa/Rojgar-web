import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { getJobById } from "@/lib/api/jobs";
import AdminTopbar from "../../_components/AdminTopbar";
import JobStatusActions from "./_components/JobStatusActions";

const statusStyles: Record<string, string> = {
    Published: "bg-success/10 text-success",
    Draft: "bg-canvas text-muted",
    Closed: "bg-danger/10 text-danger",
};

export default async function AdminJobDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const user = await getUserData();
    const result = await getJobById(id);
    const job = result.data;

    return (
        <>
            <AdminTopbar user={user} />
            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mx-auto max-w-3xl">
                    <Link
                        href="/admin/jobs"
                        className="mb-5 flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                    >
                        <ArrowLeft size={15} />
                        Back to Jobs
                    </Link>

                    <div className="rounded-2xl border border-border bg-surface p-7">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-ink">{job.title}</h1>
                                <p className="mt-1 text-sm text-body">
                                    {job.company} • {job.location} • {job.type}
                                </p>
                            </div>
                            <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                                    statusStyles[job.status] || statusStyles.Draft
                                }`}
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                {job.status}
                            </span>
                        </div>

                        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-5 sm:grid-cols-4">
                            <div>
                                <p className="text-xs text-muted">Salary</p>
                                <p className="text-sm font-semibold text-ink">{job.salaryLabel || "—"}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted">Open Positions</p>
                                <p className="text-sm font-semibold text-ink">{job.openPositions}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted">Deadline</p>
                                <p className="text-sm font-semibold text-ink">
                                    {job.deadline ? new Date(job.deadline).toLocaleDateString() : "—"}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-muted">Department</p>
                                <p className="text-sm font-semibold text-ink">{job.department || "—"}</p>
                            </div>
                        </div>

                        {job.description && (
                            <p className="mt-5 border-t border-border pt-5 text-sm leading-relaxed text-body">
                                {job.description}
                            </p>
                        )}

                        <div className="mt-6 border-t border-border pt-6">
                            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
                                Actions
                            </p>
                            <JobStatusActions jobId={job._id} status={job.status} />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
