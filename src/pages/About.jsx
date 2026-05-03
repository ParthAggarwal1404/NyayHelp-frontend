import React from "react";
import { Link } from "react-router-dom";
import {
  FaBalanceScale,
  FaShieldAlt,
  FaUserCheck,
  FaLanguage,
  FaArrowRight,
} from "react-icons/fa";
import Emblem from "../components/Emblem.jsx";

const VALUES = [
  {
    icon: <FaShieldAlt />,
    title: "Trust & Verification",
    desc: "Every advocate on NyayHelp is verified against State Bar Council records.",
  },
  {
    icon: <FaBalanceScale />,
    title: "Equal Access",
    desc: "Article 39A in spirit — affordable legal aid for every section of society.",
  },
  {
    icon: <FaUserCheck />,
    title: "Privacy First",
    desc: "Anonymous case posting and end-to-end encrypted client–lawyer chat.",
  },
  {
    icon: <FaLanguage />,
    title: "Inclusive by Design",
    desc: "Multilingual interface and voice-based input for every Indian citizen.",
  },
];

export default function About() {
  return (
    <main id="main" className="bg-gov-paper">
      {/* Page header */}
      <section className="bg-gov-hero text-white">
        <div className="max-w-7xl mx-auto px-4 py-14">
          <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase">
            About the Portal
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2">
            Building a Bridge to <span className="text-gov-saffron">Justice</span>
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl leading-relaxed">
            NyayHelp is an AI-powered legal aid &amp; lawyer-connect platform built
            with the goal of making access to justice transparent, affordable and
            inclusive for every citizen of India.
          </p>
        </div>
        <div className="gov-tricolor-strip" />
      </section>

      {/* Vision */}
      <section className="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
        <div className="flex justify-center">
          <Emblem size={180} />
        </div>
        <div>
          <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase mb-2">
            Our Mission
          </p>
          <h2 className="gov-section-title">Justice. Within Reach. For All.</h2>
          <p className="text-gov-text leading-relaxed">
            India&apos;s legal landscape is rich, but for the average citizen,
            navigating it remains complex — between confusing specialisations,
            unverified online lawyers, opaque fees, and language barriers, justice
            often feels out of reach.
          </p>
          <p className="text-gov-text leading-relaxed mt-3">
            NyayHelp solves this with AI-assisted case classification, a verified
            advocate marketplace where lawyers <em>bid</em> on cases (so citizens
            choose, not chase), multilingual support, anonymous posting for
            sensitive matters and an emergency escalation route for urgent help.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white border-y border-gov-border py-14">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="gov-section-title center text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-4 gap-5 mt-8">
            {VALUES.map((v, i) => (
              <div key={i} className="gov-card p-6 text-center border-t-4 border-t-gov-saffron">
                <div className="text-gov-navy text-3xl mb-3 inline-block">{v.icon}</div>
                <h3 className="font-serif text-lg font-bold text-gov-navy">
                  {v.title}
                </h3>
                <p className="text-sm text-gov-muted mt-2 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="gov-section-title center text-center">Project Team</h2>
        <p className="text-center text-gov-muted max-w-2xl mx-auto -mt-4 mb-8">
          A B.Tech project at The NorthCap University, Gurugram — under the
          guidance of <strong>Mr. Sumit Kumar</strong>, Department of Computer
          Science &amp; Engineering.
        </p>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <TeamCard
            name="Aryan Pawar"
            roll="22CSU030"
            role="Backend & AI/ML"
            details="Spring Boot architecture, database design, AI model integration, project documentation."
          />
          <TeamCard
            name="Ruchir Mittal"
            roll="22CSU150"
            role="Backend & Database"
            details="Backend services, database management, deployment, end-to-end system integration."
          />
          <TeamCard
            name="Parth Aggarwal"
            roll="22CSU388"
            role="Frontend & Full Stack"
            details="UI/UX, React frontend, AI interfaces, dashboards & data visualisation."
          />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gov-navy text-white">
        <div className="gov-tricolor-strip" />
        <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <h2 className="font-serif text-2xl font-bold">
            Have a legal question? Let&apos;s help you find the right advocate.
          </h2>
          <Link to="/signup" className="gov-btn-saffron">
            Get Started <FaArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
}

function TeamCard({ name, roll, role, details }) {
  return (
    <div className="gov-card p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="bg-gov-navy text-gov-saffron w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg">
          {name
            .split(" ")
            .map((p) => p[0])
            .slice(0, 2)
            .join("")}
        </div>
        <div>
          <h3 className="font-serif text-lg font-bold text-gov-navy leading-none">
            {name}
          </h3>
          <p className="text-xs text-gov-muted mt-1">{roll}</p>
        </div>
      </div>
      <span className="gov-badge bg-gov-cream text-gov-navy border-gov-saffron/40 mb-2">
        {role}
      </span>
      <p className="text-sm text-gov-muted leading-relaxed mt-2">{details}</p>
    </div>
  );
}
