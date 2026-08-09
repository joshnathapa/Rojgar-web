// centralized path definitions for API endpoints
export const API = {
    AUTH: {
        REGISTER: "/api/v1/auth/register",
        LOGIN: "/api/v1/auth/login",
        WHOAMI: "/api/v1/auth/whoami",
        UPDATE: "/api/v1/auth/update",
        RESUME: "/api/v1/auth/resume",
        FORGOT_PASSWORD: "/api/v1/auth/forgot-password",
        RESET_PASSWORD: "/api/v1/auth/reset-password",
    },
    JOBS: {
        LIST: "/api/v1/jobs",
        DETAIL: (id: string) => `/api/v1/jobs/${id}`,
        ADMIN_LIST: "/api/v1/jobs/admin/all",
    },
    APPLICATIONS: {
        BASE: "/api/v1/applications",
        DETAIL: (id: string) => `/api/v1/applications/${id}`,
        ADMIN_LIST: "/api/v1/applications/admin/all",
    },
    SAVED: {
        BASE: "/api/v1/saved",
        TOGGLE: (jobId: string) => `/api/v1/saved/${jobId}`,
    },
    COMPANIES: {
        BASE: "/api/v1/companies",
        DETAIL: (id: string) => `/api/v1/companies/${id}`,
    },
    USERS: {
        BASE: "/api/v1/users",
        STATUS: (id: string) => `/api/v1/users/${id}/status`,
    },
    ADMIN_STATS: {
        DASHBOARD: "/api/v1/admin/stats/dashboard",
        REPORTS: "/api/v1/admin/stats/reports",
    },
};
