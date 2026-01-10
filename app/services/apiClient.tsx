const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function apiFetch(url: string, options: RequestInit = {}) {
  const res = await fetch(`${BASE_URL}${url}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) throw new Error("API Error");
  return res.json();
}