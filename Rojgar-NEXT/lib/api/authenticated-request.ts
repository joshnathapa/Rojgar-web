// Internal server-only helper — NOT a Server Action. It's only ever imported by
// other lib/api/*.ts modules (both plain read functions and "use server" action
// files), never called directly from a Client Component. Keeping it directive-free
// avoids Next.js treating every export here as an invokable Action reference.
import axiosInstance from "./axios-instance";
import { getTokenCookie } from "@/lib/cookies";

async function authHeaders() {
    const token = await getTokenCookie();
    return token ? { Authorization: `Bearer ${token}` } : {};
}

// unwrap axios's generic "Request failed with status code 500" into whatever
// message our API actually sent back in the response body
function rethrow(error: any): never {
    // connection-level failures (backend not running/unreachable) often carry no
    // useful top-level .message — Node can throw AggregateError with an empty one
    const code = error?.code || error?.cause?.code || error?.errors?.[0]?.code;
    if (code === "ECONNREFUSED" || code === "ECONNRESET" || error?.name === "AggregateError") {
        throw new Error(
            `Could not reach the API server (${code || "connection failed"}). Is the backend running?`
        );
    }
    const message = error?.response?.data?.message || error?.message || "Something went wrong";
    throw new Error(message);
}

export async function authGet(path: string, params?: Record<string, any>) {
    const headers = await authHeaders();
    try {
        const response = await axiosInstance.get(path, { headers, params });
        return response.data;
    } catch (error: any) {
        rethrow(error);
    }
}

export async function authPost(path: string, data?: any, isFormData = false) {
    const headers = await authHeaders();
    try {
        const response = await axiosInstance.post(path, data, {
            headers: isFormData ? { ...headers, "Content-Type": undefined } : headers,
        });
        return response.data;
    } catch (error: any) {
        rethrow(error);
    }
}

export async function authPut(path: string, data?: any, isFormData = false) {
    const headers = await authHeaders();
    try {
        const response = await axiosInstance.put(path, data, {
            // for FormData, explicitly unset Content-Type so axios can auto-generate
            // the correct "multipart/form-data; boundary=..." header itself — forcing
            // a bare "multipart/form-data" string here has no boundary, which makes
            // multer fail to parse the body on the backend
            headers: isFormData ? { ...headers, "Content-Type": undefined } : headers,
        });
        return response.data;
    } catch (error: any) {
        rethrow(error);
    }
}

export async function authPatch(path: string, data?: any) {
    const headers = await authHeaders();
    try {
        const response = await axiosInstance.patch(path, data, { headers });
        return response.data;
    } catch (error: any) {
        rethrow(error);
    }
}

export async function authDelete(path: string) {
    const headers = await authHeaders();
    try {
        const response = await axiosInstance.delete(path, { headers });
        return response.data;
    } catch (error: any) {
        rethrow(error);
    }
}
