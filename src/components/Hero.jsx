import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaShieldAlt, FaUserCheck, FaBolt } from "react-icons/fa";
import { useAuthStore } from "../store/useAuthStore";
import { AshokaChakra } from "./Emblem.jsx";

export default function Hero() {
  const { token, user } = useAuthStore();
  const isAuth = !!token && !!user;
  const isLawyer = user?.role === "LAWYER";

  const primaryHref = isAuth ? (isLawyer ? "/lawyer/dashboard" : "/post-case") : "/signup";
  const primaryLabel = isAuth ? (isLawyer ? "Go to Dashboard" : "Post Your Case") : "Register Free";

  return (
    <section className="relative bg-gov-hero text-white overflow-hidden">
      {/* Faint chakra watermark */}
      <div className="absolute -right-24 -bottom-24 opacity-[0.07] pointer-events-none">
        <AshokaChakra size={520} />
      </div>
      {/* Geometric accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gov-saffron/10 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1 text-xs font-medium mb-5">
            <span className="w-2 h-2 rounded-full bg-gov-saffron animate-pulse" />
            Verified Lawyer Network · AI-Powered Matching
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Justice for{" "}
            <span className="text-gov-saffron">Every Citizen</span>,<br />
            Powered by Technology
          </h1>

          <p className="text-white/80 text-base md:text-lg mt-5 max-w-xl leading-relaxed">
            NyayHelp connects you with verified advocates registered with State Bar
            Councils — across categories like Criminal, Civil, Family, Property, Cyber
            and more. Post your case in minutes, receive bids from qualified lawyers,
            and consult securely.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <Link to={primaryHref} className="gov-btn-saffron group">
              {primaryLabel}
              <FaArrowRight className="group-hover:translate-x-1 transition" />
            </Link>
            <Link
              to="/lawyers"
              className="inline-flex items-center gap-2 border-2 border-white/50 text-white px-5 py-2.5 rounded font-medium hover:bg-white hover:text-gov-navy transition"
            >
              How It Works
            </Link>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap items-center gap-6 mt-10 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <FaShieldAlt className="text-gov-saffron" /> 100% Secure
            </div>
            <div className="flex items-center gap-2">
              <FaUserCheck className="text-gov-saffron" /> Bar Council Verified
            </div>
            <div className="flex items-center gap-2">
              <FaBolt className="text-gov-saffron" /> 24×7 Helpline
            </div>
          </div>
        </div>

        {/* Side info card */}
        <div className="hidden md:block">
          <div className="bg-white/95 text-gov-text rounded-md shadow-2xl border-t-4 border-gov-saffron overflow-hidden">
            <div className="bg-gov-navy text-white px-5 py-3 flex items-center justify-between">
              <h3 className="font-serif font-bold text-lg">Citizen Charter</h3>
              <span className="text-xs bg-gov-saffron text-gov-navy-dark font-bold px-2 py-0.5 rounded">
                LIVE
              </span>
            </div>
            <ul className="p-5 space-y-3 text-sm">
              <CharterRow no="01" label="Post your case anonymously, in any language" />
              <CharterRow no="02" label="Get matched with verified lawyers in &lt; 24 hours" />
              <CharterRow no="03" label="Compare fees, experience, ratings before you decide" />
              <CharterRow no="04" label="Encrypted chat — your privacy is protected by law" />
              <CharterRow no="05" label="Free helpline & emergency escalation 1800-11-1234" />
            </ul>
            <div className="bg-gov-paper px-5 py-3 border-t border-gov-border text-xs text-gov-muted">
              In line with the spirit of <span className="font-semibold text-gov-navy">Article 39A</span> of
              the Constitution of India — equal justice and free legal aid.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CharterRow({ no, label }) {
  return (
    <li className="flex items-start gap-3">
      <span className="shrink-0 w-7 h-7 bg-gov-cream text-gov-navy text-xs font-bold rounded flex items-center justify-center border border-gov-saffron/40">
        {no}
      </span>
      <span dangerouslySetInnerHTML={{ __html: label }} />
    </li>
  );
}
