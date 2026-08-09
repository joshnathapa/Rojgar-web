import { AdminStatsService } from "../../../services/admin-stats.service";

describe("Unit Test: AdminStatsService", () => {
    const adminStatsService = new AdminStatsService();

    test("getDashboardStats should return the expected shape", async () => {
        const stats = await adminStatsService.getDashboardStats();

        expect(stats.totals).toHaveProperty("totalCompanies");
        expect(stats.totals).toHaveProperty("activeJobs");
        expect(stats.totals).toHaveProperty("totalUsers");
        expect(stats.totals).toHaveProperty("totalApplications");
        expect(stats).toHaveProperty("candidateSuccessRate");
        expect(stats).toHaveProperty("avgTimeToHireDays");
        expect(Array.isArray(stats.recentActivity)).toBe(true);
        expect(Array.isArray(stats.growthTrends.jobs)).toBe(true);
        expect(Array.isArray(stats.growthTrends.applications)).toBe(true);
    });

    test("getReportsStats should return the expected shape", async () => {
        const stats = await adminStatsService.getReportsStats();

        expect(typeof stats.hiringRate).toBe("number");
        expect(typeof stats.dropOffRate).toBe("number");
        expect(typeof stats.activeJobs).toBe("number");
        expect(Array.isArray(stats.monthlyApplications)).toBe(true);
        expect(Array.isArray(stats.hiringSources)).toBe(true);
        expect(Array.isArray(stats.topHiringPartners)).toBe(true);
        expect(stats.monthlyJobTrends).toHaveProperty("new");
        expect(stats.monthlyJobTrends).toHaveProperty("closed");
    });

    test("getDashboardStats percentages should be finite numbers", async () => {
        const stats = await adminStatsService.getDashboardStats();
        expect(Number.isFinite(stats.changes.totalCompanies)).toBe(true);
        expect(Number.isFinite(stats.changes.totalUsers)).toBe(true);
    });
});
