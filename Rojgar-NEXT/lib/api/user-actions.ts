"use server";
import { revalidatePath } from "next/cache";
import { authPut } from "./authenticated-request";
import { API } from "./endpoints";

export async function updateProfile(formData: FormData) {
    const result = await authPut(API.AUTH.UPDATE, formData, true);
    revalidatePath("/dashboard/profile");
    revalidatePath("/dashboard/profile/resume");
    revalidatePath("/dashboard");
    return result;
}

export async function updateResume(data: any) {
    const result = await authPut(API.AUTH.RESUME, data);
    revalidatePath("/dashboard/profile");
    revalidatePath("/dashboard/profile/resume");
    revalidatePath("/dashboard");
    return result;
}
