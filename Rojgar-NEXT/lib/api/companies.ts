import { authGet } from "./authenticated-request";
import { API } from "./endpoints";

// reads — called from Server Components only
export async function getCompanies(params?: {
    search?: string;
    status?: string;
    page?: number;
    limit?: number;
}) {
    return authGet(API.COMPANIES.BASE, params);
}

export async function getCompanyById(id: string) {
    return authGet(API.COMPANIES.DETAIL(id));
}
