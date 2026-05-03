import React from "react";
import { Link } from "react-router-dom";
import { FaRegNewspaper, FaArrowRight } from "react-icons/fa";

const ARTICLES = [
  {
    tag: "Constitutional Law",
    date: "12 Mar 2026",
    title: "Article 39A and the Right to Free Legal Aid",
    desc: "How the Constitution mandates equal access to justice for every citizen — and what NyayHelp does to deliver it.",
  },
  {
    tag: "Cyber Law",
    date: "08 Mar 2026",
    title: "IT Act Amendments 2026: What Citizens Should Know",
    desc: "A plain-language summary of the latest amendments, with examples on online fraud, deepfakes & data privacy.",
  },
  {
    tag: "Family Law",
    date: "01 Mar 2026",
    title: "Filing for Divorce under the Hindu Marriage Act",
    desc: "Step-by-step guide on grounds, documentation, mutual consent and the role of family courts.",
  },
];

export default function LegalArticles() {
  return (
    <section className="bg-gov-paper py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase mb-1">
              Legal Awareness
            </p>
            <h2 className="gov-section-title mb-0">Latest Articles &amp; Notices</h2>
          </div>
          <Link to="/article" className="gov-link text-sm inline-flex items-center gap-1">
            View All <FaArrowRight className="text-xs" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {ARTICLES.map((a, i) => (
            <article key={i} className="gov-card p-5 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <span className="gov-badge bg-gov-cream text-gov-navy border-gov-saffron/40">
                  {a.tag}
                </span>
                <span className="text-xs text-gov-muted">{a.date}</span>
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
                {a.desc}
              </p>
              <Link
                to="/article"
                className="inline-flex items-center gap-1 text-gov-saffron font-semibold text-sm mt-4 hover:gap-2 transition-all"
              >
                Read More <FaArrowRight className="text-xs" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
