export type StoredJob = {
    id: string;
    title: string;
    dept: "SSC" | "Railway" | "Police" | "State" | "Other";
    viewedAt: number;
  };
  
  const KEY = "recentlyViewedJobs";
  const MAX = 5;
  
  export function getRecentJobs(): StoredJob[] {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  }
  
  export function addRecentJob(job: Omit<StoredJob, "viewedAt">) {
    const existing = getRecentJobs();
  
    const updated: StoredJob[] = [
      { ...job, viewedAt: Date.now() },
      ...existing.filter(j => j.id !== job.id),
    ].slice(0, MAX);
  
    localStorage.setItem(KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("recentJobsUpdated"));
  }