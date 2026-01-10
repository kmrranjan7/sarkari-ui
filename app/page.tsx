
import RightSidebar from "@/components/RightSidePanel/RightSidebar";
import MainContent from "@/components/MainContentPanel/MainContent";
import AdmitCardsPanel from "./components/LeftSidePanel/AdmitCardsPanel";
import ResultPanel from "./components/LeftSidePanel/ResultsPanel";
import RecentlyViewed from "./components/LeftSidePanel/RecentlyViewed";
import QualificationFilter from "./components/LeftSidePanel/QualificationFilter";

export default function Home() {
  return (
    <main className="mx-auto px-4 py-6">
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

    {/* ===== LEFT SIDEBAR (Desktop only) ===== */}
    <aside className="hidden lg:block lg:col-span-3 space-y-4">
      <QualificationFilter />
      <AdmitCardsPanel />
      <RecentlyViewed />
    </aside>

    {/* ===== MAIN CONTENT ===== */}
    <section className="lg:col-span-6">
      <MainContent />
    </section>

    {/* ===== RIGHT SIDEBAR ===== */}
    <aside className="hidden md:block lg:col-span-3">
      <RightSidebar />
    </aside>

    {/* ===== MOBILE / TABLET VIEW ===== */}
    <aside className="block lg:hidden space-y-4">
      <AdmitCardsPanel />
      <ResultPanel />
    </aside>

  </div>
</main>
  );
}
