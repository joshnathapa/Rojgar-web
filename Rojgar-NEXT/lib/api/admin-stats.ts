import { authGet } from "./authenticated-request";
import { API } from "./endpoints";

// reads — called from Server Components only
export async function getAdminDashboardStats() {
    return authGet(API.ADMIN_STATS.DASHBOARD);
}

export async function getAdminReportsStats() {
    return authGet(API.ADMIN_STATS.REPORTS);
}
