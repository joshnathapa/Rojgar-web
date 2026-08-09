"use server";
import { revalidatePath } from "next/cache";
import { authPost, authPatch, authDelete } from "./authenticated-request";
import { API } from "./endpoints";

export async function applyToJob(jobId: string) {
    const result = await authPost(API.APPLICATIONS.BASE, { job: jobId });
    revalidatePath("/dashboard/applications");
    revalidatePath("/dashboard");
    revalidatePath("/admin/applications");
    return result;
}

export async function withdrawApplication(id: string) {
    const result = await authDelete(API.APPLICATIONS.DETAIL(id));
    revalidatePath("/dashboard/applications");
    revalidatePath("/dashboard");
    revalidatePath("/admin/applications");
    return result;
}

export async function updateApplicationStatus(id: string, data: any) {
    const result = await authPatch(API.APPLICATIONS.DETAIL(id), data);
    revalidatePath("/admin/applications");
    revalidatePath("/dashboard/applications");
    revalidatePath("/dashboard");
    return result;
}
