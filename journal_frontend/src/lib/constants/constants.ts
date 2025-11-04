export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://journal.rtudarsjadvali.uz/api";

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  REGISTER: "/register",
} as const;

export const API_ENDPOINTS = {
  AUTH_LOGOUT: "/auth/logout",

  ADMIN_REGISTER: "/admin",
  LOGIN: "/login",
  PROFILE: "/profile",
  ADMIN_ADMIN_BY_ID: (id: string) => `/admin/${id}`,
  ADMIN_UPDATE: (id: string) => `/admin/${id}`,
  ADMIN_DELETE: (id: string) => `/admin/${id}`,

  TEACHER_TEACHERS: "/teachers",
  TEACHER_TEACHER_BY_ID: (id: string) => `/teacher/${id}`,
  TEACHER_TEACHER_UPDATE: (id: string) => `/teacher/${id}`,
  TEACHER_TEACHER_DELETE: (id: string) => `/teacher/${id}`,
};

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "access_token",
  USER: "auth_user",
  THEME: "theme",
} as const;