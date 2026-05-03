import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import {
  FaGavel,
  FaMapMarkerAlt,
  FaTags,
  FaArrowRight,
  FaInfoCircle,
} from "react-icons/fa";
import { createCase } from "../api/cases";
import { useAuthStore } from "../store/useAuthStore";

const CATEGORIES = [
  "Criminal",
  "Civil",
  "Family",
  "Corporate",
  "Property",
  "Cybercrime",
  "Divorce",
  "Tax",
  "Labour",
];

export default function PostCase() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return toast.error("Please log in first");
    setLoading(true);
    try {
      await createCase({
        clientId: user.id,
        title: formData.title,
        description: formData.description,
        category: formData.category,
        location: formData.location,
      });
      toast.success("Case posted! Verified lawyers can now bid on it.");
      setTimeout(() => navigate("/client/dashboard"), 800);
    } catch (err) {
      toast.error(err?.response?.data || err?.message || "Failed to post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main" className="min-h-[80vh] bg-gov-paper">
      <ToastContainer position="top-right" />

      {/* Page header */}
      <section className="bg-gov-hero text-white">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <p className="text-xs font-bold tracking-widest text-gov-saffron uppercase">
            Citizen Case Filing
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold mt-2 flex items-center gap-3">
            <FaGavel className="text-gov-saffron" />
            Post Your Legal Case
          </h1>
          <p className="text-white/80 mt-2 max-w-2xl">
            Describe your matter once — verified advocates in your category and
            location will respond with their bids.
          </p>
        </div>
        <div className="gov-tricolor-strip" />
      </section>

      {/* Form */}
      <section className="max-w-5xl mx-auto px-4 py-10 grid lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white border border-gov-border rounded-md shadow-gov-card overflow-hidden"
        >
          <div className="bg-gov-navy text-white px-6 py-3">
            <h2 className="font-serif text-xl font-bold">Case Filing Form</h2>
          </div>

          <div className="p-6 md:p-8 space-y-5">
            <div>
              <label className="gov-label">Case Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Property dispute with builder"
                className="gov-input"
                required
                maxLength={120}
              />
            </div>

            <div>
              <label className="gov-label">Detailed Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Share all relevant facts. The more detail you give, the better lawyers can assess your case."
                className="gov-input min-h-[160px] resize-y"
                required
                minLength={20}
              />
              <p className="text-xs text-gov-muted mt-1">
                Avoid sharing OTPs, bank passwords or other secrets. NyayHelp will never ask for these.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="gov-label">
                  <FaTags className="inline mr-1 text-gov-saffron" /> Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="gov-input"
                  required
                >
                  <option value="">Select category</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="gov-label">
                  <FaMapMarkerAlt className="inline mr-1 text-gov-saffron" /> Court of Jurisdiction
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. New Delhi"
                  className="gov-input"
                  required
                />
              </div>
            </div>

            <div className="bg-gov-cream border border-gov-saffron/40 p-3 rounded text-sm text-gov-navy flex gap-2">
              <FaInfoCircle className="text-gov-saffron mt-0.5 shrink-0" />
              <span>
                Your case will only be visible to <strong>verified advocates</strong>{" "}
                matching your category &amp; location. Anonymous mode and document
                upload are coming soon.
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="gov-btn-primary w-full justify-center text-base disabled:opacity-50"
            >
              {loading ? "Posting Case..." : "Submit Case"} <FaArrowRight />
            </button>
          </div>
        </form>

        {/* Side info */}
        <aside className="space-y-4">
          <div className="gov-card p-5">
            <h3 className="font-serif text-lg font-bold text-gov-navy mb-2">
              What Happens Next?
            </h3>
            <ol className="text-sm text-gov-muted space-y-3 list-decimal list-inside">
              <li>Your case goes live for verified lawyers in your category &amp; city.</li>
              <li>Lawyers apply with their proposed fees.</li>
              <li>You compare bids and hire the right fit.</li>
              <li>Once hired, secure chat opens with your lawyer.</li>
            </ol>
          </div>
          <div className="gov-card p-5 border-l-4 border-l-gov-saffron">
            <h3 className="font-serif text-lg font-bold text-gov-navy mb-2">
              Need Urgent Help?
            </h3>
            <p className="text-sm text-gov-muted">
              For matters of harassment, dowry, cyber-fraud or violence — call our
              24×7 emergency helpline.
            </p>
            <a
              href="tel:1800111234"
              className="gov-btn-saffron w-full justify-center mt-3"
            >
              Call 1800-11-1234
            </a>
          </div>
        </aside>
      </section>
    </main>
  );
}
