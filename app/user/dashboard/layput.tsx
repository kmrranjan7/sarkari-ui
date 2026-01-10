"use client";

import { useAuth } from "@/hooks/userAuth";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, role } = useAuth("USER");

  if (!isAuthenticated || role !== "USER") {
    return null;
  }

  return (
    <div>
      <header style={{ padding: 20, background: "#222", color: "white" }}>
        <h2>User Dashboard</h2>
      </header>
      <main style={{ padding: 20 }}>{children}</main>
    </div>
  );
}