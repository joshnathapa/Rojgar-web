import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getUserData } from "@/lib/cookies";
import AdminTopbar from "../../_components/AdminTopbar";
import NewUserForm from "./_components/NewUserForm";

export default async function NewUserPage() {
    const user = await getUserData();

    return (
        <>
            <AdminTopbar user={user} />
            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mx-auto max-w-2xl">
                    <Link
                        href="/admin/users"
                        className="mb-5 flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                    >
                        <ArrowLeft size={15} />
                        Back to Users
                    </Link>
                    <h1 className="mb-6 text-2xl font-bold text-ink">Create User</h1>
                    <NewUserForm />
                </div>
            </section>
        </>
    );
}
