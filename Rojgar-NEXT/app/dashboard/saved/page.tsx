import { getUserData } from "@/lib/cookies";
import { getSavedJobs } from "@/lib/api/saved";
import DashboardTopbar from "../_components/DashboardTopbar";
import SavedFilters from "./_components/SavedFilters";
import SavedJobCard from "./_components/SavedJobCard";

export default async function SavedJobsPage() {
    const user = await getUserData();
    const result = await getSavedJobs();
    const savedJobs = result.data || [];

    return (
        <>
            <DashboardTopbar user={user} searchPlaceholder="Search saved items..." />

            <section className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
                <div className="mb-6 flex items-center gap-3">
                    <h1 className="text-2xl font-bold text-ink">Saved Jobs</h1>
                    <span className="rounded-full bg-canvas-strong px-2.5 py-1 text-xs font-bold text-brand">
                        {savedJobs.length}
                    </span>
                </div>

                <SavedFilters />

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {savedJobs.map((saved: any) => (
                        <SavedJobCard key={saved._id} saved={saved} />
                    ))}
                    {savedJobs.length === 0 && (
                        <p className="text-sm text-muted">
                            You haven&apos;t saved any jobs yet — browse jobs and tap the bookmark icon.
                        </p>
                    )}
                </div>
            </section>
        </>
    );
}
