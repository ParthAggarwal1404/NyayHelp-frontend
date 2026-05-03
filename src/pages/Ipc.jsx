import React, { useState, useMemo } from "react";
import { FaSearch, FaBookOpen } from "react-icons/fa";

const SECTIONS = [
  { code: "302", title: "Punishment for Murder", chapter: "XVI", desc: "Whoever commits murder shall be punished with death, or imprisonment for life, and shall also be liable to fine." },
  { code: "307", title: "Attempt to Murder", chapter: "XVI", desc: "Whoever does any act with such intention or knowledge that, if he by that act caused death, he would be guilty of murder…" },
  { code: "354", title: "Assault on Woman with Intent to Outrage Modesty", chapter: "XVI", desc: "Imprisonment up to 5 years and fine for assault or criminal force used on a woman with intent to outrage her modesty." },
  { code: "375", title: "Rape", chapter: "XVI", desc: "Defines the offence of rape and describes the seven circumstances under which sexual intercourse is rape." },
  { code: "376", title: "Punishment for Rape", chapter: "XVI", desc: "Rigorous imprisonment for not less than ten years which may extend to imprisonment for life." },
  { code: "379", title: "Punishment for Theft", chapter: "XVII", desc: "Imprisonment up to 3 years, or fine, or both." },
  { code: "420", title: "Cheating and Dishonestly Inducing Delivery of Property", chapter: "XVII", desc: "Imprisonment up to 7 years and fine — applies to fraudulent transactions and inducing delivery of property." },
  { code: "498A", title: "Husband or Relative of Husband Subjecting Woman to Cruelty", chapter: "XXA", desc: "Imprisonment up to 3 years and fine — protects married women from cruelty including dowry harassment." },
  { code: "499", title: "Defamation", chapter: "XXI", desc: "Whoever, by words or signs, makes or publishes any imputation concerning any person intending to harm reputation…" },
  { code: "504", title: "Intentional Insult with Intent to Provoke Breach of Peace", chapter: "XXII", desc: "Imprisonment up to 2 years, or fine, or both." },
  { code: "506", title: "Punishment for Criminal Intimidation", chapter: "XXII", desc: "Imprisonment up to 2 years, or fine, or both — extends to 7 years for aggravated forms." },
  { code: "509", title: "Word, Gesture or Act Intended to Insult Modesty of a Woman", chapter: "XVI", desc: "Simple imprisonment up to 3 years, and with fine." },
];

export default function Ipc() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SECTIONS;
    return SECTIONS.filter(
      (s) =>
        s.code.includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main id="main">
      <section className="bg-gov-hero text-white">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase">
            Citizen Reference
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold mt-2">
            Indian Penal Code (IPC) — Section Database
          </h1>
          <p className="text-white/80 mt-2 max-w-2xl">
            A searchable reference of common IPC sections in plain language. For
            specific advice on your matter, consult a verified advocate.
          </p>
        </div>
        <div className="gov-tricolor-strip" />
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="bg-white border border-gov-border rounded-md p-4 mb-6 flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[260px]">
            <FaSearch className="absolute left-3 top-3 text-gov-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by section number or keyword (e.g. 'theft', '302')"
              className="gov-input pl-9"
            />
          </div>
          <p className="text-sm text-gov-muted">
            <strong className="text-gov-navy">{filtered.length}</strong> sections
            shown
          </p>
        </div>

        {/* Table */}
        <div className="bg-white border border-gov-border rounded-md overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gov-navy text-white">
              <tr>
                <th className="px-4 py-3 text-left font-semibold w-24">Section</th>
                <th className="px-4 py-3 text-left font-semibold">Offence</th>
                <th className="px-4 py-3 text-left font-semibold w-28 hidden md:table-cell">Chapter</th>
                <th className="px-4 py-3 text-right font-semibold w-32">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-10 text-gov-muted">
                    No sections match your search.
                  </td>
                </tr>
              ) : (
                filtered.map((s) => (
                  <tr key={s.code} className="border-t border-gov-border hover:bg-gov-paper">
                    <td className="px-4 py-3 font-bold text-gov-saffron">§ {s.code}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-gov-navy">{s.title}</p>
                      <p className="text-xs text-gov-muted line-clamp-1">{s.desc}</p>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell text-gov-muted">
                      Chapter {s.chapter}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setActive(s)}
                        className="gov-btn-ghost text-xs"
                      >
                        <FaBookOpen /> Read
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-gov-muted mt-4 italic">
          Disclaimer: Summaries are for citizen awareness. The full statutory text is
          authoritative — please refer to the Indian Penal Code, 1860 for legal proceedings.
        </p>
      </section>

      {/* Modal */}
      {active && (
        <div className="fixed inset-0 z-50 bg-gov-navy/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-md max-w-xl w-full overflow-hidden shadow-2xl">
            <div className="bg-gov-navy text-white px-5 py-3 flex items-center justify-between">
              <h3 className="font-serif font-bold">
                IPC § {active.code} — {active.title}
              </h3>
              <button
                onClick={() => setActive(null)}
                className="text-white/80 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="p-5 space-y-3">
              <span className="gov-badge bg-gov-cream border-gov-saffron/40 text-gov-navy">
                Chapter {active.chapter}
              </span>
              <p className="text-gov-text leading-relaxed">{active.desc}</p>
              <div className="bg-gov-paper border border-gov-border p-3 rounded text-xs text-gov-muted">
                Need help with a case under this section?{" "}
                <a href="/post-case" className="gov-link font-semibold">
                  Post your case
                </a>{" "}
                and verified criminal lawyers will respond.
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
