import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import {
  FaPlus,
  FaFolderOpen,
  FaCheckCircle,
  FaCommentDots,
  FaUserTie,
  FaTimes,
} from "react-icons/fa";
import { getClientCases, getApplications, selectLawyer } from "../api/cases";
import { useAuthStore } from "../store/useAuthStore";

export default function ClientDashboard() {
  const user = useAuthStore((s) => s.user);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCaseId, setActiveCaseId] = useState(null);
  const [applications, setApplications] = useState([]);
  const [appsLoading, setAppsLoading] = useState(false);

  const loadCases = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await getClientCases(user.id);
      setCases(data);
    } catch (err) {
      toast.error("Failed to load cases");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCases();
  }, [user?.id]);

  const openApplications = async (caseId) => {
    setActiveCaseId(caseId);
    setAppsLoading(true);
    try {
      const data = await getApplications(caseId);
      setApplications(data);
    } catch (err) {
      toast.error("Failed to load bids");
    } finally {
      setAppsLoading(false);
    }
  };

  const handleSelect = async (caseId, lawyerId) => {
    try {
      await selectLawyer(caseId, lawyerId);
      toast.success("Lawyer hired — secure chat is now enabled.");
      setActiveCaseId(null);
      await loadCases();
    } catch (err) {
      toast.error(err?.response?.data || "Failed to hire lawyer");
    }
  };

  const stats = {
    total: cases.length,
    open: cases.filter((c) => c.status === "OPEN").length,
    assigned: cases.filter((c) => c.status === "ASSIGNED").length,
  };

  return (
    <main id="main" className="min-h-[80vh] bg-gov-paper">
      <ToastContainer position="top-right" />

      {/* Header */}
      <section className="bg-gov-hero text-white">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase">
              Citizen Dashboard
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold mt-1">
              Welcome, <span className="text-gov-saffron">{user?.name}</span>
            </h1>
            <p className="text-white/80 mt-1 text-sm">
              Manage your legal cases and connect with verified advocates.
            </p>
          </div>
          <Link to="/post-case" className="gov-btn-saffron">
            <FaPlus /> Post New Case
          </Link>
        </div>
        <div className="gov-tricolor-strip" />
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatCard icon={<FaFolderOpen />} label="Total Cases" value={stats.total} />
          <StatCard icon={<FaCommentDots />} label="Open / Bidding" value={stats.open} />
          <StatCard icon={<FaCheckCircle />} label="Assigned" value={stats.assigned} />
        </div>

        <h2 className="font-serif text-2xl font-bold text-gov-navy mb-4 border-b border-gov-border pb-2">
          Your Cases
        </h2>

        {loading ? (
          <div className="flex justify-center py-16">
            <span className="loading loading-spinner loading-lg text-gov-navy" />
          </div>
        ) : cases.length === 0 ? (
          <div className="bg-white border border-gov-border rounded-md p-10 text-center">
            <p className="text-gov-muted mb-4">
              You haven&apos;t filed any cases yet.
            </p>
            <Link to="/post-case" className="gov-btn-primary">
              <FaPlus /> Post Your First Case
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {cases.map((c) => (
              <article
                key={c.id}
                className="gov-card overflow-hidden flex flex-col"
              >
                <div className="bg-gov-navy text-white px-5 py-2.5 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wide font-semibold">
                    Case #{c.id}
                  </span>
                  <span className={`gov-badge gov-status-${c.status}`}>{c.status}</span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-lg font-bold text-gov-navy">
                    {c.title}
                  </h3>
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
                    {c.status === "OPEN" && (
                      <button
                        onClick={() => openApplications(c.id)}
                        className="gov-btn-saffron text-sm"
                      >
                        <FaUserTie /> View Bids
                      </button>
                    )}
                    {c.status === "ASSIGNED" && (
                      <Link
                        to={`/chat/${c.id}`}
                        className="inline-flex items-center justify-center gap-2 bg-gov-green text-white px-4 py-2 rounded font-semibold hover:bg-gov-green-dark transition text-sm"
                      >
                        <FaCommentDots /> Secure Chat
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Applications Modal */}
      {activeCaseId && (
        <div className="fixed inset-0 bg-gov-navy/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-gov-border rounded-md max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl">
            <div className="bg-gov-navy text-white px-5 py-3 flex items-center justify-between sticky top-0">
              <h3 className="font-serif text-xl font-bold">
                Lawyer Bids — Case #{activeCaseId}
              </h3>
              <button
                onClick={() => setActiveCaseId(null)}
                className="text-white/80 hover:text-white"
              >
                <FaTimes />
              </button>
            </div>
            <div className="p-5">
              {appsLoading ? (
                <div className="flex justify-center py-10">
                  <span className="loading loading-spinner loading-lg text-gov-navy" />
                </div>
              ) : applications.length === 0 ? (
                <p className="text-gov-muted text-center py-8">
                  No advocate has bid on this case yet. Hang tight!
                </p>
              ) : (
                <ul className="divide-y divide-gov-border">
                  {applications.map((app) => (
                    <li
                      key={app.lawyerId}
                      className="py-4 flex flex-wrap items-center gap-4 justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <div className="bg-gov-navy text-gov-saffron w-12 h-12 rounded-full flex items-center justify-center font-bold">
                          {(app.name || "L").slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="font-serif text-lg font-bold text-gov-navy">
                            {app.name || `Advocate #${app.lawyerId}`}
                          </h4>
                          <p className="text-xs text-gov-muted">
                            {app.category} · {app.experience} yrs
                          </p>
                          <p className="text-sm text-gov-navy font-semibold mt-1">
                            Fees: ₹{app.fees}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`gov-badge gov-status-${app.status}`}>
                          {app.status}
                        </span>
                        {app.status === "APPLIED" && (
                          <button
                            onClick={() =>
                              handleSelect(activeCaseId, app.lawyerId)
                            }
                            className="bg-gov-green text-white px-4 py-1.5 rounded font-semibold hover:bg-gov-green-dark transition text-sm"
                          >
                            Hire
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="gov-card p-5 flex items-center gap-4 border-l-4 border-l-gov-saffron">
      <div className="text-gov-navy text-3xl">{icon}</div>
      <div>
        <p className="text-xs uppercase tracking-wide text-gov-muted">{label}</p>
        <p className="font-serif text-3xl font-bold text-gov-navy">{value}</p>
      </div>
    </div>
  );
}
