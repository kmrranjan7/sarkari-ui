"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Role = "USER" | "ADMIN" | null;

interface AuthState {
  token: string | null;
  role: Role;
  isAuthenticated: boolean;
}

export function useAuth(requiredRole?: Role) {
  const router = useRouter();
  const [auth, setAuth] = useState<AuthState>({
    token: null,
    role: null,
    isAuthenticated: false,
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role") as Role;

    if (!token) {
      // Not logged in
      router.push("/login");
      return;
    }

    // Logged in
    setAuth({
      token,
      role,
      isAuthenticated: true,
    });

    // Role-based protection
    if (requiredRole && role !== requiredRole) {
      router.push("/unauthorized");
    }
  }, [requiredRole, router]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  return {
    ...auth,
    logout,
  };
}