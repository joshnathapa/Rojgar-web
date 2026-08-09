import { authGet } from "./authenticated-request";
import { API } from "./endpoints";

// read — called from Server Components only
export async function getUsersForAdmin(params?: {
    search?: string;
    status?: string;
    page?: number;
    limit?: number;
}) {
    return authGet(API.USERS.BASE, params);
}
