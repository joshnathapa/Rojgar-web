import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getJobById } from "@/lib/api/jobs";
import { whoami } from "@/lib/api/user";
import CompanyLogo from "@/app/_components/CompanyLogo";
import ApplyForm from "./_components/ApplyForm";

export default async function ApplyPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const result = await getJobById(id);
    const job = result.data;

    const whoamiResult = await whoami();
    const user = whoamiResult.data;
    const resume = user.resume || {};
    const hasResume = Boolean(resume.summary || resume.experience?.length > 0);

    return (
        <div className="px-6 py-8 lg:px-10">
            <div className="mx-auto max-w-3xl">
                <Link
                    href={`/jobs/${job._id}`}
                    className="mb-5 flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                    <ArrowLeft size={15} />
                    Back to Job Details
                </Link>

                <div className="mb-6 flex items-center gap-4 rounded-2xl bg-canvas p-6">
                    <CompanyLogo
                        logoUrl={job.companyId?.logoUrl}
                        name={job.company}
                        className="h-14 w-14 rounded-xl text-lg"
                    />
                    <div>
                        <h1 className="text-2xl font-bold text-ink">{job.title}</h1>
                        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-body">
                            <span>{job.company}</span>
                            <span>•</span>
                            <span>{job.location}</span>
                            <span>•</span>
                            <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-semibold uppercase text-success">
                                {job.type}
                            </span>
                        </p>
                    </div>
                </div>

                <ApplyForm user={user} jobId={job._id} jobTitle={job.title} hasResume={hasResume} resumeTitle={resume.title} />
            </div>
        </div>
    );
}
