import DashboardSidebar from "./_components/DashboardSidebar";
import { getUserData } from "@/lib/cookies";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user = await getUserData();

    return (
        <div className="flex h-screen overflow-hidden bg-canvas">
            <DashboardSidebar user={user} />
            <div className="flex h-screen min-w-0 flex-1 flex-col overflow-hidden lg:ml-[280px]">
                {children}
            </div>
        </div>
    );
}
