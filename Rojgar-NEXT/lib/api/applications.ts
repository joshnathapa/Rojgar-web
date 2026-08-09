import { authGet } from "./authenticated-request";
import { API } from "./endpoints";

// reads — called from Server Components only
export async function getMyApplications() {
    return authGet(API.APPLICATIONS.BASE);
}

export async function getApplicationsForAdmin(params?: Record<string, any>) {
    return authGet(API.APPLICATIONS.ADMIN_LIST, params);
}

export async function getApplicationByIdForAdmin(id: string) {
    return authGet(API.APPLICATIONS.DETAIL(id));
}
