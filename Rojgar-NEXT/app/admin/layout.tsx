import AdminSidebar from "./_components/AdminSidebar";
import { getUserData } from "@/lib/cookies";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user = await getUserData();

    return (
        <div className="flex h-screen overflow-hidden bg-canvas">
            <AdminSidebar user={user} />
            <div className="flex h-screen min-w-0 flex-1 flex-col overflow-hidden lg:ml-[260px]">
                {children}
            </div>
        </div>
    );
}
