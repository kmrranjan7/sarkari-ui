import LatestJobsFilterInfinite from "@/components/MainContentPanel/MainContent";


export const metadata = {
  title: "Latest Government Jobs | SarkariJobs",
  description: "Find latest government jobs, notifications, vacancies, and updates",
};

export default function LatestJobPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      <LatestJobsFilterInfinite />
    </main>
  );
}