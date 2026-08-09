import { getUserData } from "@/lib/cookies";
import { whoami } from "@/lib/api/user";
import DashboardTopbar from "../../_components/DashboardTopbar";
import EditProfileForm from "./_components/EditProfileForm";

export default async function EditProfilePage() {
    const sessionUser = await getUserData();
    const result = await whoami();

    return (
        <>
            <DashboardTopbar user={sessionUser} hasNotification={false} />
            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <EditProfileForm user={result.data} />
            </section>
        </>
    );
}
