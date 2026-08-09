import Link from "next/link";
import { Download, Share2, UserRound, Briefcase, GraduationCap, Pencil } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { whoami } from "@/lib/api/user";
import DashboardTopbar from "../../_components/DashboardTopbar";

const languageLevelPercent: Record<string, number> = {
    Native: 100,
    Fluent: 85,
    Advanced: 70,
    Conversational: 50,
    Basic: 25,
};

export default async function ResumePage() {
    const sessionUser = await getUserData();
    const result = await whoami();
    const user = result.data;
    const resume = user.resume || {};
    const displayName = [user.firstName, user.lastName].filter(Boolean).join(" ") || user.username;

    const hasContent = Boolean(
        resume.summary || resume.experience?.length || resume.skills?.length
    );

    return (
        <>
            <DashboardTopbar user={sessionUser} hasNotification={false} />

            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mx-auto max-w-5xl">
                    <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-7 sm:flex-row sm:items-start">
                        <div>
                            <h1 className="text-3xl font-bold text-ink">{displayName}</h1>
                            {resume.title && (
                                <p className="mt-1 text-base font-semibold text-brand">{resume.title}</p>
                            )}
                            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-body">
                                {user.email && <span>{user.email}</span>}
                                {user.phoneNumber && <span>{user.phoneNumber}</span>}
                                {resume.location && <span>{resume.location}</span>}
                            </div>
                        </div>
                        <div className="flex shrink-0 gap-3">
                            <Link
                                href="/dashboard/profile/resume/edit"
                                className="flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
                            >
                                <Pencil size={16} />
                                Edit
                            </Link>
                            <button className="flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:bg-canvas">
                                <Download size={16} />
                                Download CV
                            </button>
                            <button className="flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-strong">
                                <Share2 size={16} />
                                Share
                            </button>
                        </div>
                    </div>

                    {!hasContent && (
                        <div className="mt-6 rounded-2xl border border-dashed border-border-strong bg-surface p-10 text-center">
                            <p className="text-sm text-body">
                                You haven&apos;t filled in your resume details yet.
                            </p>
                            <Link
                                href="/dashboard/profile/resume/edit"
                                className="mt-3 inline-flex h-11 items-center rounded-lg bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-strong"
                            >
                                Fill Resume Details
                            </Link>
                        </div>
                    )}

                    {hasContent && (
                        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
                            <div className="space-y-6">
                                {resume.summary && (
                                    <div className="rounded-2xl border border-border bg-surface p-6">
                                        <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-ink">
                                            <UserRound size={18} className="text-brand" />
                                            Professional Summary
                                        </h2>
                                        <p className="text-sm leading-relaxed text-body">{resume.summary}</p>
                                    </div>
                                )}

                                {resume.experience?.length > 0 && (
                                    <div className="rounded-2xl border border-border bg-surface p-6">
                                        <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-ink">
                                            <Briefcase size={18} className="text-brand" />
                                            Professional Experience
                                        </h2>
                                        <div className="space-y-6">
                                            {resume.experience.map((job: any, i: number) => (
                                                <div key={i} className="border-l-2 border-canvas-strong pl-4">
                                                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                                                        <h3 className="font-bold text-ink">{job.title}</h3>
                                                        <span className="rounded-full bg-canvas px-2.5 py-0.5 text-xs font-semibold text-muted">
                                                            {job.period}
                                                        </span>
                                                    </div>
                                                    <p className="mb-2 text-sm font-semibold text-brand">
                                                        {job.company}
                                                    </p>
                                                    {job.bullets?.length > 0 && (
                                                        <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-body">
                                                            {job.bullets.map((b: string, j: number) => (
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
                                            <GraduationCap size={18} className="text-brand" />
                                            Education
                                        </h2>
                                        <div className="space-y-4">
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
                                        <h2 className="mb-3 text-base font-bold text-ink">Skills</h2>
                                        {resume.skills?.length > 0 && (
                                            <div className="mb-4 flex flex-wrap gap-2">
                                                {resume.skills.map((s: string) => (
                                                    <span
                                                        key={s}
                                                        className="rounded-full bg-canvas-strong px-3 py-1 text-xs font-semibold text-brand"
                                                    >
                                                        {s}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        {resume.tools?.length > 0 && (
                                            <>
                                                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
                                                    Tools
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {resume.tools.map((tool: string) => (
                                                        <span
                                                            key={tool}
                                                            className="rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-ink"
                                                        >
                                                            {tool}
                                                        </span>
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )}

                                {resume.languages?.length > 0 && (
                                    <div className="rounded-2xl border border-border bg-surface p-6">
                                        <h2 className="mb-3 text-base font-bold text-ink">Languages</h2>
                                        <div className="space-y-3">
                                            {resume.languages.map((lang: any, i: number) => (
                                                <div key={i}>
                                                    <div className="mb-1 flex items-center justify-between text-sm">
                                                        <span className="text-ink">{lang.name}</span>
                                                        <span className="text-muted">{lang.level}</span>
                                                    </div>
                                                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas">
                                                        <div
                                                            className="h-full rounded-full bg-success"
                                                            style={{
                                                                width: `${languageLevelPercent[lang.level] || 50}%`,
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {resume.certifications?.length > 0 && (
                                    <div className="rounded-2xl border border-border bg-surface p-6">
                                        <h2 className="mb-3 text-base font-bold text-ink">Certifications</h2>
                                        <ul className="space-y-3 text-sm">
                                            {resume.certifications.map((c: any, i: number) => (
                                                <li key={i}>
                                                    <p className="font-semibold text-ink">{c.name}</p>
                                                    {c.issuer && <p className="text-xs text-muted">{c.issuer}</p>}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {resume.awards?.length > 0 && (
                                    <div className="rounded-2xl bg-brand p-6 text-white">
                                        <h2 className="mb-3 text-base font-bold">Awards</h2>
                                        <ul className="space-y-2 text-sm">
                                            {resume.awards.map((a: string, i: number) => (
                                                <li key={i}>{a}</li>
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
