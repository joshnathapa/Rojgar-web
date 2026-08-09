import { Trash2 } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { getMyApplications } from "@/lib/api/applications";
import DashboardTopbar from "../_components/DashboardTopbar";
import WithdrawButton from "./_components/WithdrawButton";

const statusStyles: Record<string, string> = {
    Applied: "bg-brand/10 text-brand",
    Reviewing: "bg-warning/10 text-warning",
    Shortlisted: "bg-success/10 text-success",
    Interview: "bg-accent/10 text-accent",
    Rejected: "bg-danger/10 text-danger",
    "Offer Received": "bg-success/15 text-success",
    Hired: "bg-brand/15 text-brand",
};

export default async function ApplicationsPage() {
    const user = await getUserData();
    const result = await getMyApplications();
    const { applications, stats } = result.data;

    return (
        <>
            <DashboardTopbar user={user} searchPlaceholder="Search applications..." />

            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-[1.5px] text-muted">
                        Jobs / My Applications
                    </p>
                    <h1 className="mt-2 text-3xl font-bold text-ink">Applications Tracking</h1>
                    <p className="mt-1 text-sm text-body">
                        Manage and track your active job applications.
                    </p>
                </div>

                <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                            Total Applied
                        </p>
                        <p className="mt-2 text-3xl font-bold text-ink">{stats.total}</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                            In Progress
                        </p>
                        <p className="mt-2 text-3xl font-bold text-ink">{stats.interviewing}</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                            Rejected
                        </p>
                        <p className="mt-2 text-3xl font-bold text-ink">{stats.rejected}</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                            Offers &amp; Hires
                        </p>
                        <p className="mt-2 text-3xl font-bold text-ink">{stats.offers}</p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-border text-xs font-semibold uppercase tracking-wide text-muted">
                                <th className="px-5 py-4">Company &amp; Role</th>
                                <th className="px-5 py-4">Date Applied</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4">Next Step</th>
                                <th className="px-5 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {applications.map((app: any) => (
                                <tr key={app._id} className="border-b border-border last:border-0">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-canvas-strong text-sm font-bold text-brand">
                                                {app.job?.company?.charAt(0)}
                                            </span>
                                            <div>
                                                <p className="font-semibold text-ink">{app.job?.title}</p>
                                                <p className="text-xs text-muted">{app.job?.company}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 text-body">
                                        {new Date(app.createdAt).toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "2-digit",
                                            year: "numeric",
                                        })}
                                    </td>
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[app.status] || statusStyles.Applied
                                                }`}
                                        >
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-body">
                                        {app.nextStep ? (
                                            <span className="font-semibold text-ink">{app.nextStep}</span>
                                        ) : (
                                            <span className="italic text-muted">Awaiting update</span>
                                        )}
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <WithdrawButton id={app._id} />
                                    </td>
                                </tr>
                            ))}
                            {applications.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-5 py-10 text-center text-sm text-muted">
                                        You haven&apos;t applied to any jobs yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    <div className="border-t border-border px-5 py-4 text-sm text-muted">
                        Showing {applications.length} application{applications.length === 1 ? "" : "s"}
                    </div>
                </div>
            </section>
        </>
    );
}
