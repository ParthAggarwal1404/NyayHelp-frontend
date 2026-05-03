import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import {
  FaSearch,
  FaCheckCircle,
  FaCommentDots,
  FaBriefcase,
  FaGavel,
  FaShieldAlt,
} from "react-icons/fa";
import {
  getCasesForLawyer,
  getAcceptedCases,
  applyForCase,
} from "../api/cases";
import { getProfileByAuthId } from "../api/users";
import { useAuthStore } from "../store/useAuthStore";

export default function LawyerDashboard() {
  const user = useAuthStore((s) => s.user);
  const [profile, setProfile] = useState(null);
  const [matchingCases, setMatchingCases] = useState([]);
  const [acceptedCases, setAcceptedCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("matching");

  const loadAll = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const prof = await getProfileByAuthId(user.id);
      setProfile(prof);

      const [match, accepted] = await Promise.all([
        getCasesForLawyer(prof.category || "", prof.location || ""),
        getAcceptedCases(user.id),
      ]);
      setMatchingCases(match);
      setAcceptedCases(accepted);
    } catch (err) {
      toast.error("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, [user?.id]);

  const handleApply = async (caseId) => {
    try {
      await applyForCase(caseId, user.id);
      toast.success("Bid submitted — client will review your application.");
    } catch (err) {
      toast.error(err?.response?.data || "Failed to apply");
    }
  };

  return (
    <main id="main" className="min-h-[80vh] bg-gov-paper">
      <ToastContainer position="top-right" />

      {/* Header */}
      <section className="bg-gov-hero text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase">
            Advocate Dashboard
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-2">
            <div className="bg-white/10 border border-white/20 p-3 rounded">
              <FaGavel className="text-gov-saffron text-2xl" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-serif text-2xl md:text-3xl font-bold">
                Adv. <span className="text-gov-saffron">{user?.name}</span>
              </h1>
              {profile && (
                <p className="text-white/80 text-sm mt-1">
                  {profile.category} · {profile.location} · {profile.experience} yrs
                  · Bar Council Status:{" "}
                  <span className={`gov-badge gov-status-${profile.verificationStatus} ml-1`}>
                    {profile.verificationStatus}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="gov-tricolor-strip" />
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatCard icon={<FaSearch />} label="Matching Open Cases" value={matchingCases.length} />
          <StatCard icon={<FaCheckCircle />} label="Active Clients" value={acceptedCases.length} />
          <StatCard
            icon={<FaBriefcase />}
            label="Specialisation"
            value={profile?.category || "—"}
            small
          />
        </div>

        {/* Tabs */}
        <div className="bg-white border border-gov-border rounded-md flex w-fit mb-6 overflow-hidden">
          <button
            onClick={() => setTab("matching")}
            className={`px-5 py-2 text-sm font-semibold transition ${
              tab === "matching"
                ? "bg-gov-navy text-white"
                : "text-gov-text hover:bg-gov-paper"
            }`}
          >
            Matching Cases
          </button>
          <button
            onClick={() => setTab("active")}
            className={`px-5 py-2 text-sm font-semibold transition ${
              tab === "active"
                ? "bg-gov-navy text-white"
                : "text-gov-text hover:bg-gov-paper"
            }`}
          >
            My Active Cases
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <span className="loading loading-spinner loading-lg text-gov-navy" />
          </div>
        ) : tab === "matching" ? (
          <CaseList
            cases={matchingCases}
            empty="No matching open cases right now. Check back later."
            renderActions={(c) => (
              <button onClick={() => handleApply(c.id)} className="gov-btn-saffron text-sm">
                <FaShieldAlt /> Submit Bid
              </button>
            )}
          />
        ) : (
          <CaseList
            cases={acceptedCases}
            empty="No active clients yet — apply for cases on the Matching tab."
            renderActions={(c) => (
              <Link
                to={`/chat/${c.id}`}
                className="inline-flex items-center justify-center gap-2 bg-gov-green text-white px-4 py-2 rounded font-semibold hover:bg-gov-green-dark transition text-sm"
              >
                <FaCommentDots /> Secure Chat
              </Link>
            )}
          />
        )}
      </div>
    </main>
  );
}

function CaseList({ cases, empty, renderActions }) {
  if (cases.length === 0) {
    return (
      <div className="bg-white border border-gov-border rounded-md p-10 text-center text-gov-muted">
        {empty}
      </div>
    );
  }
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {cases.map((c) => (
        <article key={c.id} className="gov-card overflow-hidden flex flex-col">
          <div className="bg-gov-navy text-white px-5 py-2.5 flex items-center justify-between">
            <span className="text-xs uppercase tracking-wide font-semibold">
              Case #{c.id}
            </span>
            <span className={`gov-badge gov-status-${c.status}`}>{c.status}</span>
          </div>
          <div className="p-5 flex-1 flex flex-col">
            <h3 className="font-serif text-lg font-bold text-gov-navy">{c.title}</h3>
            <p className="text-sm text-gov-muted mt-2 line-clamp-3">
              {c.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-3 text-xs">
              <span className="gov-badge bg-gov-cream text-gov-navy border-gov-saffron/40">
                {c.category}
              </span>
              <span className="gov-badge bg-gov-cream text-gov-navy border-gov-saffron/40">
                {c.location}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto pt-4">
              {renderActions(c)}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function StatCard({ icon, label, value, small }) {
  return (
    <div className="gov-card p-5 flex items-center gap-4 border-l-4 border-l-gov-saffron">
      <div className="text-gov-navy text-3xl">{icon}</div>
      <div>
        <p className="text-xs uppercase tracking-wide text-gov-muted">{label}</p>
        <p className={`font-serif font-bold text-gov-navy ${small ? "text-xl" : "text-3xl"}`}>
          {value}
        </p>
      </div>
    </div>
  );
}
