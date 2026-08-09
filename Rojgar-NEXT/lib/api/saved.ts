import { authGet } from "./authenticated-request";
import { API } from "./endpoints";

// read — called from Server Components only
export async function getSavedJobs() {
    return authGet(API.SAVED.BASE);
}
