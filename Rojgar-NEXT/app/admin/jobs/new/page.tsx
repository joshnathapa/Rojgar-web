import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import { getCompanies } from "@/lib/api/companies";
import AdminTopbar from "../../_components/AdminTopbar";
import NewJobForm from "./_components/NewJobForm";

export default async function NewJobPage() {
    const user = await getUserData();
    const companiesResult = await getCompanies({ limit: 50 });
    const companies = companiesResult.data?.companies || [];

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
                    <h1 className="mb-6 text-2xl font-bold text-ink">Create Job</h1>
                    <NewJobForm companies={companies} />
                </div>
            </section>
        </>
    );
}
