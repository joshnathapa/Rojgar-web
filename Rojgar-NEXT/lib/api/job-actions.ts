"use server";
import { revalidatePath } from "next/cache";
import { authPost, authPut, authDelete } from "./authenticated-request";
import { API } from "./endpoints";

export async function createJob(data: any) {
    const result = await authPost(API.JOBS.LIST, data);
    revalidatePath("/admin/jobs");
    revalidatePath("/jobs");
    revalidatePath("/dashboard");
    return result;
}

export async function updateJob(id: string, data: any) {
    const result = await authPut(API.JOBS.DETAIL(id), data);
    revalidatePath("/admin/jobs");
    revalidatePath(`/admin/jobs/${id}`);
    revalidatePath("/jobs");
    revalidatePath(`/jobs/${id}`);
    return result;
}

export async function deleteJob(id: string) {
    const result = await authDelete(API.JOBS.DETAIL(id));
    revalidatePath("/admin/jobs");
    revalidatePath("/jobs");
    return result;
}
