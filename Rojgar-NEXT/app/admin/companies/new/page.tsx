import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import AdminTopbar from "../../_components/AdminTopbar";
import NewCompanyForm from "./_components/NewCompanyForm";

export default async function NewCompanyPage() {
    const user = await getUserData();

    return (
        <>
            <AdminTopbar user={user} />
            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mx-auto max-w-2xl">
                    <Link
                        href="/admin/companies"
                        className="mb-5 flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                    >
                        <ArrowLeft size={15} />
                        Back to Companies
                    </Link>
                    <h1 className="mb-6 text-2xl font-bold text-ink">Add Company</h1>
                    <NewCompanyForm />
                </div>
            </section>
        </>
    );
}
