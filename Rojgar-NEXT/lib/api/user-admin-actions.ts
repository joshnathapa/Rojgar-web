"use server";
import { revalidatePath } from "next/cache";
import { authPost, authPatch } from "./authenticated-request";
import { API } from "./endpoints";

export async function createUserAsAdmin(data: any) {
    const result = await authPost(API.USERS.BASE, data);
    revalidatePath("/admin/users");
    return result;
}

export async function updateUserStatus(id: string, status: "active" | "suspended") {
    const result = await authPatch(API.USERS.STATUS(id), { status });
    revalidatePath("/admin/users");
    return result;
}
