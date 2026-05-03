import React from "react";
import { Link } from "react-router-dom";
import {
  FaGavel,
  FaShieldAlt,
  FaFileContract,
  FaUserSecret,
  FaCalculator,
  FaExclamationTriangle,
  FaLanguage,
  FaMapMarkedAlt,
} from "react-icons/fa";

const SERVICES = [
  {
    icon: <FaGavel />,
    title: "AI Case Categorisation",
    desc: "Just describe your problem — our AI classifies it into the right legal domain instantly.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Verified Lawyer Network",
    desc: "Every advocate is verified against State Bar Council records before listing.",
  },
  {
    icon: <FaFileContract />,
    title: "Legal Document Drafting",
    desc: "Auto-generate affidavits, rent agreements, complaints with case-specific data.",
  },
  {
    icon: <FaUserSecret />,
    title: "Anonymous Case Posting",
    desc: "Sensitive cases like harassment, dowry, cyber-fraud — posted with identity protected.",
  },
  {
    icon: <FaCalculator />,
    title: "Smart Fee Estimator",
    desc: "AI-powered fee predictions so you can budget legal services with confidence.",
  },
  {
    icon: <FaExclamationTriangle />,
    title: "Emergency Escalation",
    desc: "Priority routing for urgent matters — connect with on-call lawyers within minutes.",
  },
  {
    icon: <FaLanguage />,
    title: "Multilingual Support",
    desc: "Post your case in Hindi, English, Marathi, Tamil & 7+ Indian languages.",
  },
  {
    icon: <FaMapMarkedAlt />,
    title: "Location-Based Discovery",
    desc: "Find advocates near your court of jurisdiction — Delhi, Mumbai, Bengaluru & more.",
  },
];

export default function Services() {
  return (
    <section className="bg-gov-paper py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase mb-2">
            Services Offered
          </p>
          <h2 className="gov-section-title center inline-block">
            What NyayHelp Provides
          </h2>
          <p className="text-gov-muted max-w-2xl mx-auto mt-2">
            A complete suite of digital legal services — built for the citizen, designed
            for transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => (
            <div key={i} className="gov-card p-5 border-t-4 border-t-gov-saffron">
              <div className="text-gov-navy text-3xl mb-3">{s.icon}</div>
              <h3 className="font-serif text-lg font-bold text-gov-navy mb-1.5">
                {s.title}
              </h3>
              <p className="text-sm text-gov-muted leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/lawyers" className="gov-btn-primary">
            Explore the Portal
          </Link>
        </div>
      </div>
    </section>
  );
}
