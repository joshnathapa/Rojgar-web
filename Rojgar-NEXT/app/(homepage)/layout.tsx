import Footer from "../_components/Footer";
import Navbar from "../_components/Navbar";
import { getUserData } from "@/lib/cookies";

export default async function Layout({ children }: { children: React.ReactNode }) {
    const user = await getUserData();

    return (
        <div className="flex min-h-screen flex-col bg-canvas-wash">
            <Navbar user={user} />
            <div className="mx-auto w-full max-w-[1440px]">
                {children}
            </div>
            <Footer />
        </div>
    );
}
