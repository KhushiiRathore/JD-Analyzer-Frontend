export const BASE_URL = import.meta.env.VITE_API_URL;

export const API_PATHS = {
    AUTH: {
        REGISTER: "/api/v1/auth/register",
        LOGIN: "/api/v1/auth/login",
        GET_USER: "/api/v1/auth/getUser",
        UPDATE_SKILLS: "/api/v1/auth/updateSkills",
    },
    ANALYZER: {
        ANALYZE: "/api/v1/analyzer/analyze",
        GET_HISTORY: "/api/v1/analyzer/history",
        GET_BY_ID: (id) => `/api/v1/analyzer/${id}`,
        DELETE: (id) => `/api/v1/analyzer/${id}`,
    },
};