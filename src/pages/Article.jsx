import React, { useState } from "react";
import { FaSearch, FaRegNewspaper, FaCalendarAlt, FaUser } from "react-icons/fa";

const ARTICLES = [
  {
    id: 1,
    tag: "Constitutional Law",
    date: "12 Mar 2026",
    author: "Adv. Ananya Verma",
    title: "Article 39A and the Right to Free Legal Aid",
    summary:
      "How the Constitution mandates equal access to justice for every citizen — and what NyayHelp does to deliver it.",
  },
  {
    id: 2,
    tag: "Cyber Law",
    date: "08 Mar 2026",
    author: "Adv. Karan Joshi",
    title: "IT Act Amendments 2026: What Citizens Should Know",
    summary:
      "A plain-language summary of the latest amendments — online fraud, deepfakes & data privacy.",
  },
  {
    id: 3,
    tag: "Family Law",
    date: "01 Mar 2026",
    author: "Adv. Priya Sharma",
    title: "Filing for Divorce under the Hindu Marriage Act",
    summary:
      "Step-by-step guide on grounds, documentation, mutual consent and the role of family courts.",
  },
  {
    id: 4,
    tag: "Property Law",
    date: "22 Feb 2026",
    author: "Adv. Rohan Mehta",
    title: "Registration of a Sale Deed: A Citizen's Checklist",
    summary:
      "Avoid common pitfalls when registering immovable property — stamp duty, TDS, witnesses & more.",
  },
  {
    id: 5,
    tag: "Criminal Law",
    date: "15 Feb 2026",
    author: "Adv. Saurabh Tiwari",
    title: "Filing an FIR: Your Rights as a Complainant",
    summary:
      "What the police can and cannot refuse, escalation routes, and how Section 154 protects you.",
  },
  {
    id: 6,
    tag: "Labour Law",
    date: "07 Feb 2026",
    author: "Adv. Neha Kapoor",
    title: "Industrial Disputes Act: A Worker's Guide",
    summary:
      "Termination, retrenchment, gratuity — knowing your statutory entitlements.",
  },
];

const TAGS = ["All", "Constitutional Law", "Cyber Law", "Family Law", "Property Law", "Criminal Law", "Labour Law"];

export default function Article() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");

  const filtered = ARTICLES.filter((a) => {
    const matchTag = tag === "All" || a.tag === tag;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q);
    return matchTag && matchQ;
  });

  return (
    <main id="main">
      {/* Page header */}
      <section className="bg-gov-hero text-white">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase">
            Knowledge Resources
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold mt-2">
            Legal Articles &amp; Citizen Notices
          </h1>
          <p className="text-white/80 mt-2 max-w-2xl">
            Plain-language guides written by verified advocates, curated for the
            ordinary citizen.
          </p>
        </div>
        <div className="gov-tricolor-strip" />
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        {/* Filters */}
        <div className="bg-white border border-gov-border rounded-md p-4 mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-3 text-gov-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles by title or topic..."
              className="gov-input pl-9"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <button
                key={t}
                onClick={() => setTag(t)}
                className={`px-3 py-1.5 text-xs font-semibold rounded border transition ${
                  tag === t
                    ? "bg-gov-navy text-white border-gov-navy"
                    : "border-gov-border text-gov-text hover:border-gov-navy"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Articles grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gov-muted">
            No articles match your search.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((a) => (
              <article key={a.id} className="gov-card p-5 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="gov-badge bg-gov-cream text-gov-navy border-gov-saffron/40">
                    {a.tag}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-gov-navy text-gov-saffron p-2.5 rounded">
                    <FaRegNewspaper />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-gov-navy leading-snug">
                    {a.title}
                  </h3>
                </div>
                <p className="text-sm text-gov-muted mt-3 flex-1 leading-relaxed">
                  {a.summary}
                </p>
                <div className="flex items-center justify-between text-xs text-gov-muted border-t border-gov-border pt-3 mt-4">
                  <span className="inline-flex items-center gap-1">
                    <FaUser className="text-gov-saffron" /> {a.author}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FaCalendarAlt className="text-gov-saffron" /> {a.date}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
