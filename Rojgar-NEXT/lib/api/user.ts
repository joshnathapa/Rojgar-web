import { authGet } from "./authenticated-request";
import { API } from "./endpoints";

// read-only — called from Server Components only, no "use server" needed
export async function whoami() {
    return authGet(API.AUTH.WHOAMI);
}
