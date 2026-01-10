import api from "@/lib/api";

export const getUserDashboard = () => api.get("/user/dashboard");
export const getAdminDashboard = () => api.get("/admin/dashboard");