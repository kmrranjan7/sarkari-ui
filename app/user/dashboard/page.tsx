"use client";
import { useEffect, useRef, useState } from "react";
import { getUserDashboard } from "@/services/dashboardService";
import { useAuth } from "@/hooks/userAuth";

export default function UserDashboard() {
  const {logout } = useAuth("USER");
  const [data, setData] = useState("");
  const called = useRef(false);

  useEffect(() => {
    if (called.current) return;
    called.current = true;

    getUserDashboard()
      .then(res => setData(res.data))
      .catch(() => setData("Unauthorized"));
  }, []);

  return <p>{data}<button onClick={logout}>Logout</button></p>;
}