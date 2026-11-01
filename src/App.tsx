import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { useGlassPointer } from "@/lib/useGlassPointer";

import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import WhatWeDoPage from "@/pages/WhatWeDoPage";
import TeamPage from "@/pages/TeamPage";
import StoriesPage from "@/pages/StoriesPage";
import JoinPage from "@/pages/JoinPage";
import ContactPage from "@/pages/ContactPage";

function NotFoundPage() {
  return (
    <div className="container-x flex min-h-[70vh] flex-col items-center justify-center gap-6 py-32 text-center">
      <p className="mono-label text-lime">404</p>
      <h1 className="display-lg text-cream">
        This page has not been written yet.
      </h1>
      <p className="prose-share max-w-md">
        The link may be old, or the section may still be in the works.
      </p>
      <Link to="/" className="btn btn-primary mt-2">
        <span>Back home</span>
      </Link>
    </div>
  );
}

export default function App() {
  useGlassPointer();
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <div className="grain flex min-h-screen flex-col bg-ink text-cream antialiased">
        <ScrollProgress />
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/what-we-do" element={<WhatWeDoPage />} />
            <Route path="/what-we-do/:tab" element={<WhatWeDoPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/team/:tab" element={<TeamPage />} />
            <Route path="/stories" element={<StoriesPage />} />
            <Route path="/join" element={<JoinPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
