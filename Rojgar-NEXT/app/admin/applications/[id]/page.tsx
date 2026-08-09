import Link from "next/link";
import {
    ArrowLeft,
    Mail,
    Phone,
    Briefcase,
    Building2,
    CalendarClock,
    GraduationCap,
    Award,
} from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { getApplicationByIdForAdmin } from "@/lib/api/applications";
import UserAvatar from "@/app/_components/UserAvatar";
import AdminTopbar from "../../_components/AdminTopbar";
import ApplicationStatusSelect from "../_components/ApplicationStatusSelect";

export default async function AdminApplicationDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const user = await getUserData();
    const result = await getApplicationByIdForAdmin(id);
    const app = result.data;
    const applicant = app.user || {};
    const job = app.job || {};
    const resume = applicant.resume || {};
    const hasResume = Boolean(resume.summary || resume.experience?.length);

    return (
        <>
            <AdminTopbar user={user} />
            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mx-auto max-w-4xl">
                    <Link
                        href="/admin/applications"
                        className="mb-5 flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                    >
                        <ArrowLeft size={15} />
                        Back to Applications
                    </Link>

                    <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-7 sm:flex-row sm:items-start">
                        <div className="flex gap-4">
                            <UserAvatar
                                imageUrl={applicant.imageUrl}
                                name={`${applicant.firstName || ""} ${applicant.lastName || ""}`.trim()}
                                className="h-16 w-16 rounded-full text-xl"
                            />
                            <div>
                                <h1 className="text-2xl font-bold text-ink">
                                    {applicant.firstName} {applicant.lastName}
                                </h1>
                                {resume.title && (
                                    <p className="mt-0.5 text-sm font-semibold text-brand">{resume.title}</p>
                                )}
                                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-body">
                                    <span className="flex items-center gap-1.5">
                                        <Mail size={14} />
                                        {applicant.email}
                                    </span>
                                    {applicant.phoneNumber && (
                                        <span className="flex items-center gap-1.5">
                                            <Phone size={14} />
                                            {applicant.phoneNumber}
                                        </span>
                                    )}
                                </p>
                            </div>
                        </div>
                        <div className="shrink-0">
                            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
                                Status
                            </p>
                            <ApplicationStatusSelect id={app._id} status={app.status} />
                        </div>
                    </div>

                    <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
                        <h2 className="mb-4 text-base font-bold text-ink">Applied For</h2>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-body">
                            <span className="flex items-center gap-1.5">
                                <Briefcase size={15} className="text-brand" />
                                {job.title}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Building2 size={15} className="text-brand" />
                                {job.company}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <CalendarClock size={15} className="text-brand" />
                                Applied{" "}
                                {new Date(app.createdAt).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "2-digit",
                                    year: "numeric",
                                })}
                            </span>
                        </div>
                        {job._id && (
                            <Link
                                href={`/admin/jobs/${job._id}`}
                                className="mt-3 inline-block text-sm font-semibold text-brand hover:underline"
                            >
                                View job posting →
                            </Link>
                        )}
                    </div>

                    {!hasResume && (
                        <div className="mt-6 rounded-2xl border border-dashed border-border-strong bg-surface p-8 text-center">
                            <p className="text-sm text-body">
                                This candidate hasn&apos;t filled in their resume details yet.
                            </p>
                        </div>
                    )}

                    {hasResume && (
                        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
                            <div className="space-y-6">
                                {resume.summary && (
                                    <div className="rounded-2xl border border-border bg-surface p-6">
                                        <h2 className="mb-3 text-base font-bold text-ink">
                                            Professional Summary
                                        </h2>
                                        <p className="text-sm leading-relaxed text-body">{resume.summary}</p>
                                    </div>
                                )}

                                {resume.experience?.length > 0 && (
                                    <div className="rounded-2xl border border-border bg-surface p-6">
                                        <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-ink">
                                            <Briefcase size={17} className="text-brand" />
                                            Experience
                                        </h2>
                                        <div className="space-y-5">
                                            {resume.experience.map((exp: any, i: number) => (
                                                <div key={i} className="border-l-2 border-canvas-strong pl-4">
                                                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                                                        <h3 className="font-bold text-ink">{exp.title}</h3>
                                                        <span className="text-xs text-muted">{exp.period}</span>
                                                    </div>
                                                    <p className="mb-1.5 text-sm font-semibold text-brand">
                                                        {exp.company}
                                                    </p>
                                                    {exp.bullets?.length > 0 && (
                                                        <ul className="list-disc space-y-1 pl-4 text-sm text-body">
                                                            {exp.bullets.map((b: string, j: number) => (
                                                                <li key={j}>{b}</li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {resume.education?.length > 0 && (
                                    <div className="rounded-2xl border border-border bg-surface p-6">
                                        <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-ink">
                                            <GraduationCap size={17} className="text-brand" />
                                            Education
                                        </h2>
                                        <div className="space-y-3">
                                            {resume.education.map((edu: any, i: number) => (
                                                <div key={i} className="flex flex-wrap items-baseline justify-between gap-2">
                                                    <div>
                                                        <p className="font-bold text-ink">{edu.degree}</p>
                                                        <p className="text-sm text-brand">{edu.school}</p>
                                                    </div>
                                                    <span className="text-sm text-muted">{edu.period}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-6">
                                {(resume.skills?.length > 0 || resume.tools?.length > 0) && (
                                    <div className="rounded-2xl border border-border bg-surface p-6">
                                        <h2 className="mb-3 text-base font-bold text-ink">Skills &amp; Tools</h2>
                                        <div className="flex flex-wrap gap-2">
                                            {resume.skills?.map((s: string) => (
                                                <span
                                                    key={s}
                                                    className="rounded-full bg-canvas-strong px-3 py-1 text-xs font-semibold text-brand"
                                                >
                                                    {s}
                                                </span>
                                            ))}
                                            {resume.tools?.map((t: string) => (
                                                <span
                                                    key={t}
                                                    className="rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-ink"
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {resume.certifications?.length > 0 && (
                                    <div className="rounded-2xl border border-border bg-surface p-6">
                                        <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-ink">
                                            <Award size={17} className="text-brand" />
                                            Certifications
                                        </h2>
                                        <ul className="space-y-2 text-sm">
                                            {resume.certifications.map((c: any, i: number) => (
                                                <li key={i}>
                                                    <p className="font-semibold text-ink">{c.name}</p>
                                                    {c.issuer && <p className="text-xs text-muted">{c.issuer}</p>}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
