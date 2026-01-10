"use client";

import { useAuth } from "@/hooks/userAuth";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, role } = useAuth("ADMIN");

  if (!isAuthenticated || role !== "ADMIN") {
    return null; // Prevent UI flash before redirect
  }

  return (
    <div>
      <header style={{ padding: 20, background: "#222", color: "white" }}>
        <h2>Admin Panel</h2>
      </header>
      <main style={{ padding: 20 }}>{children}</main>
    </div>
  );
}