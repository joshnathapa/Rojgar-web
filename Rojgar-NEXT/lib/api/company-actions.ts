"use server";
import { revalidatePath } from "next/cache";
import { authPost, authPut, authDelete } from "./authenticated-request";
import { API } from "./endpoints";

export async function createCompany(data: FormData | any) {
    const isFormData = typeof FormData !== "undefined" && data instanceof FormData;
    const result = await authPost(API.COMPANIES.BASE, data, isFormData);
    revalidatePath("/admin/companies");
    revalidatePath("/admin/jobs/new");
    return result;
}

export async function updateCompany(id: string, data: FormData | any) {
    const isFormData = typeof FormData !== "undefined" && data instanceof FormData;
    const result = await authPut(API.COMPANIES.DETAIL(id), data, isFormData);
    revalidatePath("/admin/companies");
    return result;
}

export async function deleteCompany(id: string) {
    const result = await authDelete(API.COMPANIES.DETAIL(id));
    revalidatePath("/admin/companies");
    revalidatePath("/admin/jobs/new");
    return result;
}
