import React from "react";
import Hero from "../components/Hero.jsx";
import StatsBand from "../components/StatsBand.jsx";
import AnnouncementBar from "../components/AnnouncementBar.jsx";
import FeaturedLawyers from "../components/FeaturedLawyers.jsx";
import LegalArticles from "../components/LegalArticles.jsx";
import Services from "../components/Services.jsx";
import { Link } from "react-router-dom";
import { FaArrowRight, FaShieldAlt } from "react-icons/fa";

export default function Home() {
  return (
    <main id="main">
      <AnnouncementBar />
      <Hero />
      <StatsBand />
      <Services />
      <FeaturedLawyers />
      <LegalArticles />

      {/* Final CTA banner */}
      <section className="relative bg-gov-navy text-white">
        <div className="gov-tricolor-strip" />
        <div className="max-w-7xl mx-auto px-4 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <FaShieldAlt className="text-gov-saffron text-4xl shrink-0" />
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold">
                Justice should not depend on your income, language, or location.
              </h2>
              <p className="text-white/70 text-sm md:text-base mt-1">
                Register today — it&apos;s free, secure, and verified by the NyayHelp team.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/signup" className="gov-btn-saffron">
              Register as Citizen <FaArrowRight />
            </Link>
            <Link
              to="/lawyerSignup"
              className="inline-flex items-center gap-2 border-2 border-white/50 text-white px-5 py-2.5 rounded font-medium hover:bg-white hover:text-gov-navy transition"
            >
              Register as Advocate
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
