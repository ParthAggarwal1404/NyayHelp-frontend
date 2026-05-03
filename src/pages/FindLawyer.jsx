import React from "react";
import { Link } from "react-router-dom";
import {
  FaGavel,
  FaSearch,
  FaCheckCircle,
  FaComments,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";
import { useAuthStore } from "../store/useAuthStore";
import FeaturedLawyers from "../components/FeaturedLawyers.jsx";

const STEPS = [
  {
    icon: <FaGavel />,
    title: "Post Your Case",
    desc: "Describe your legal issue, pick a category and your city — takes under a minute.",
  },
  {
    icon: <FaSearch />,
    title: "Receive Bids",
    desc: "Verified advocates matching your category & location apply with their fees.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Hire the Best Fit",
    desc: "Compare experience, fees, ratings — and hire the lawyer you trust.",
  },
  {
    icon: <FaComments />,
    title: "Chat & Resolve",
    desc: "Securely chat with your lawyer, share documents, resolve your case.",
  },
];

export default function FindLawyer() {
  const { token, user } = useAuthStore();
  const isAuth = !!token && !!user;
  const isLawyer = user?.role === "LAWYER";

  const ctaHref = isAuth ? (isLawyer ? "/lawyer/dashboard" : "/post-case") : "/signup";
  const ctaLabel = isAuth ? (isLawyer ? "Go to Dashboard" : "Post Case Now") : "Register Free";

  return (
    <main id="main">
      {/* Header */}
      <section className="bg-gov-hero text-white">
        <div className="max-w-7xl mx-auto px-4 py-14">
          <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase">
            Verified Advocate Directory
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2">
            Find the Right <span className="text-gov-saffron">Advocate</span> for You
          </h1>
          <p className="text-white/80 mt-3 max-w-2xl leading-relaxed">
            Skip endless directories. With NyayHelp you post your case once — and
            verified lawyers come to you with their best offers.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={ctaHref} className="gov-btn-saffron">
              {ctaLabel} <FaArrowRight />
            </Link>
            {!isAuth && (
              <Link
                to="/lawyerSignup"
                className="inline-flex items-center gap-2 border-2 border-white/50 text-white px-5 py-2.5 rounded font-medium hover:bg-white hover:text-gov-navy transition"
              >
                I am an Advocate
              </Link>
            )}
          </div>
        </div>
        <div className="gov-tricolor-strip" />
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase mb-2">
            How It Works
          </p>
          <h2 className="gov-section-title center inline-block">
            From Case to Resolution — in 4 Steps
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {STEPS.map((s, i) => (
            <div key={i} className="gov-card p-6 text-center relative border-t-4 border-t-gov-saffron">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gov-navy text-gov-saffron rounded-full font-bold text-sm flex items-center justify-center">
                {i + 1}
              </div>
              <div className="text-gov-navy text-3xl mb-3 inline-block mt-2">
                {s.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-gov-navy">{s.title}</h3>
              <p className="text-sm text-gov-muted mt-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <FeaturedLawyers />

      {/* Trust band */}
      <section className="bg-gov-navy text-white">
        <div className="gov-tricolor-strip" />
        <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-6 items-center">
          <div className="flex items-start gap-4">
            <FaShieldAlt className="text-gov-saffron text-4xl shrink-0" />
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold">
                Every advocate is Bar-Council verified.
              </h2>
              <p className="text-white/70 mt-1">
                Documents, registration ID and credentials checked — before listing.
              </p>
            </div>
          </div>
          <div className="md:text-right">
            <Link to={ctaHref} className="gov-btn-saffron">
              {ctaLabel} <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
