"use server";
import { revalidatePath } from "next/cache";
import { authPost } from "./authenticated-request";
import { API } from "./endpoints";

export async function toggleSavedJob(jobId: string) {
    const result = await authPost(API.SAVED.TOGGLE(jobId));
    revalidatePath("/dashboard/saved");
    revalidatePath("/dashboard/profile");
    revalidatePath(`/jobs/${jobId}`);
    return result;
}
