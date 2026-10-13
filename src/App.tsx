import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/ScrollToTop";

import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import TeamPage from "@/pages/TeamPage";
import CompetitionsPage from "@/pages/CompetitionsPage";
import CompetitionDetailPage from "@/pages/CompetitionDetailPage";
import BlogsPage from "@/pages/BlogsPage";
import BlogDetailPage from "@/pages/BlogDetailPage";
import ResourcesPage from "@/pages/ResourcesPage";
import AnnouncementsPage from "@/pages/AnnouncementsPage";
import SponsorsPage from "@/pages/SponsorsPage";
import InvestmentTeamPage from "@/pages/InvestmentTeamPage";

function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-4">
      <h1 className="text-4xl font-extrabold text-neutral-100">404</h1>
      <p className="text-neutral-400">Page not found.</p>
      <Link to="/" className="skeleton-btn-primary">
        Return Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-neutral-950 text-neutral-100 antialiased">
        <Navbar />
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/competitions" element={<CompetitionsPage />} />
            <Route path="/competitions/:slug" element={<CompetitionDetailPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:slug" element={<BlogDetailPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/announcements" element={<AnnouncementsPage />} />
            <Route path="/sponsors" element={<SponsorsPage />} />
            <Route path="/investment-team" element={<InvestmentTeamPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
