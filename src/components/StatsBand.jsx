import React from "react";
import { FaUserTie, FaGavel, FaUsers, FaLanguage } from "react-icons/fa";

const STATS = [
  { icon: <FaUserTie />, value: "12,500+", label: "Verified Advocates" },
  { icon: <FaGavel />, value: "48,000+", label: "Cases Resolved" },
  { icon: <FaUsers />, value: "1,20,000+", label: "Citizens Served" },
  { icon: <FaLanguage />, value: "10+", label: "Indian Languages" },
];

export default function StatsBand() {
  return (
    <section className="bg-white border-y border-gov-border">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-gov-border">
        {STATS.map((s, i) => (
          <div key={i} className="px-3 md:px-6 text-center">
            <div className="text-gov-saffron text-3xl flex justify-center mb-2">
              {s.icon}
            </div>
            <p className="font-serif text-2xl md:text-3xl font-bold text-gov-navy">
              {s.value}
            </p>
            <p className="text-xs md:text-sm text-gov-muted mt-1 uppercase tracking-wide">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
