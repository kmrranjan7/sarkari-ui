// lib/api.ts
export async function fetchNotifications(
    type: "ADMIT" | "RESULT",
    page: number,
    size = 10
  ) {
    const res = await fetch(
      `http://localhost:8080/api/notifications?type=${type}&page=${page}&size=${size}`,
      { cache: "no-store" }
    );
  
    if (!res.ok) throw new Error("Failed to fetch");
  
    return res.json();
  }