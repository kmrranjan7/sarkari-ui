"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/userAuth";

export default function AdminDashboard() {
  const { token, logout } = useAuth("ADMIN");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) return;

    fetch("http://localhost:8080/admin/dashboard", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.text();
      })
      .then(data => setMessage(data))
      .catch(() => setMessage("Access Denied"));
  }, [token]);

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>{message}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}