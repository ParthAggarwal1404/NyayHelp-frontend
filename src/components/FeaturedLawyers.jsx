import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle, FaStar, FaArrowRight } from "react-icons/fa";

const LAWYERS = [
  {
    name: "Adv. Rohan Mehta",
    barId: "D/12345/2014",
    specialty: "Criminal Law",
    location: "New Delhi",
    experience: "8 yrs",
    rating: 4.8,
    cases: "210+",
    fees: "₹2,500 onwards",
  },
  {
    name: "Adv. Priya Sharma",
    barId: "M/45678/2016",
    specialty: "Family & Divorce",
    location: "Mumbai",
    experience: "6 yrs",
    rating: 4.9,
    cases: "180+",
    fees: "₹1,800 onwards",
  },
  {
    name: "Adv. Arjun Sinha",
    barId: "K/98765/2012",
    specialty: "Corporate & Tax",
    location: "Bengaluru",
    experience: "10 yrs",
    rating: 4.7,
    cases: "320+",
    fees: "₹4,000 onwards",
  },
];

export default function FeaturedLawyers() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase mb-1">
              Empanelled Advocates
            </p>
            <h2 className="gov-section-title mb-0">Verified Lawyer Directory</h2>
          </div>
          <Link to="/lawyers" className="gov-link text-sm inline-flex items-center gap-1">
            View All <FaArrowRight className="text-xs" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {LAWYERS.map((l, i) => (
            <article
              key={i}
              className="gov-card overflow-hidden flex flex-col"
            >
              {/* Card top: navy band */}
              <div className="bg-gov-navy text-white px-5 py-3 flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider font-semibold">
                  {l.specialty}
                </span>
                <span className="inline-flex items-center gap-1 text-xs">
                  <FaCheckCircle className="text-gov-saffron" /> Verified
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-serif text-xl font-bold text-gov-navy">{l.name}</h3>
                <p className="text-xs text-gov-muted">Bar Council ID: {l.barId}</p>

                <dl className="grid grid-cols-2 gap-2 mt-4 text-sm">
                  <Field label="Experience" value={l.experience} />
                  <Field label="Location" value={l.location} />
                  <Field label="Cases Handled" value={l.cases} />
                  <Field label="Consultation" value={l.fees} />
                </dl>

                <div className="flex items-center gap-1 mt-4 text-gov-saffron text-sm">
                  <FaStar /> <FaStar /> <FaStar /> <FaStar />
                  <FaStar className="opacity-60" />
                  <span className="ml-1 text-gov-muted">{l.rating} / 5</span>
                </div>

                <Link
                  to="/lawyers"
                  className="gov-btn-outline mt-5 w-full justify-center text-sm"
                >
                  View Profile
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-wide text-gov-muted">{label}</dt>
      <dd className="font-semibold text-gov-text">{value}</dd>
    </div>
  );
}
