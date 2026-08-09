import { authGet } from "./authenticated-request";
import axiosInstance from "./axios-instance";
import { API } from "./endpoints";

function describeError(error: any, fallback: string): string {
    const code = error?.code || error?.cause?.code || error?.errors?.[0]?.code;
    if (code === "ECONNREFUSED" || code === "ECONNRESET" || error?.name === "AggregateError") {
        return `Could not reach the API server (${code || "connection failed"}). Is the backend running?`;
    }
    return error?.response?.data?.message || error?.message || fallback;
}

// public — no auth required, called from Server Components only
export async function getJobs(params?: Record<string, any>) {
    try {
        const response = await axiosInstance.get(API.JOBS.LIST, { params });
        return response.data;
    } catch (error: any) {
        throw new Error(describeError(error, "Failed to load jobs"));
    }
}

export async function getJobById(id: string) {
    try {
        const response = await axiosInstance.get(API.JOBS.DETAIL(id));
        return response.data;
    } catch (error: any) {
        throw new Error(describeError(error, "Failed to load job"));
    }
}

// admin read — called from Server Components only
export async function getJobsForAdmin(params?: Record<string, any>) {
    return authGet(API.JOBS.ADMIN_LIST, params);
}
