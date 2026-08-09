import { Suspense } from "react";
import { getUserData } from "@/lib/cookies";
import { whoami } from "@/lib/api/user";
import DashboardTopbar from "../../../_components/DashboardTopbar";
import ResumeWizardForm from "./_components/ResumeWizardForm";

export default async function ResumeEditPage() {
    const sessionUser = await getUserData();
    const result = await whoami();

    return (
        <>
            <DashboardTopbar user={sessionUser} hasNotification={false} />
            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <Suspense fallback={null}>
                    <ResumeWizardForm user={result.data} />
                </Suspense>
            </section>
        </>
    );
}
