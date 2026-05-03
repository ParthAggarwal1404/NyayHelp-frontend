import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaMapMarkerAlt,
  FaIdBadge,
  FaArrowRight,
  FaShieldAlt,
  FaGavel,
} from "react-icons/fa";
import { register as apiRegister } from "../api/auth";
import Emblem from "../components/Emblem.jsx";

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

export default function LawyerSignup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    location: "",
    experience: "",
    category: "",
    fees: "",
    barId: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiRegister({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: "LAWYER",
        location: formData.location,
        category: formData.category,
        experience: Number(formData.experience),
        fees: Number(formData.fees),
      });
      toast.success("Registration submitted — pending verification.");
      setTimeout(() => navigate("/lawyerLogin"), 900);
    } catch (err) {
      toast.error(err?.response?.data || err?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main" className="min-h-[80vh] bg-gov-paper py-10">
      <ToastContainer position="top-right" />
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-3 gap-6 items-stretch">
        <aside className="hidden lg:flex flex-col justify-between bg-gov-hero text-white rounded-md overflow-hidden shadow-gov-card">
          <div className="p-8">
            <Emblem size={64} className="mb-4" />
            <h2 className="font-serif text-3xl font-bold mb-3">Advocate Onboarding</h2>
            <p className="text-white/80 leading-relaxed">
              Join the verified NyayHelp advocate network. Submit your details —
              our verification team will review your Bar Council registration and
              activate your profile.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FaShieldAlt className="mt-0.5 text-gov-saffron" />
                Verification typically takes 24–72 hours
              </li>
              <li className="flex items-start gap-2">
                <FaShieldAlt className="mt-0.5 text-gov-saffron" />
                Once verified, you can bid on matching cases
              </li>
              <li className="flex items-start gap-2">
                <FaShieldAlt className="mt-0.5 text-gov-saffron" />
                Your data is protected by NyayHelp&apos;s privacy policy
              </li>
            </ul>
          </div>
          <div className="gov-tricolor-strip" />
        </aside>

        <section className="lg:col-span-2 bg-white border border-gov-border rounded-md shadow-gov-card overflow-hidden">
          <div className="bg-gov-navy text-white px-6 py-3 flex items-center justify-between">
            <h1 className="font-serif text-xl font-bold flex items-center gap-2">
              <FaGavel className="text-gov-saffron" /> Advocate Registration
            </h1>
            <span className="text-xs uppercase tracking-wider text-gov-saffron">
              Verification Pending
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
            {/* Section 1: Identity */}
            <div>
              <h3 className="font-serif text-lg font-bold text-gov-navy border-b border-gov-border pb-1 mb-4">
                Personal Details
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="gov-label">Full Name</label>
                  <div className="relative">
                    <FaUser className="absolute left-3 top-3 text-gov-muted" />
                    <input
                      type="text"
                      name="name"
                      placeholder="e.g. Adv. Rohan Mehta"
                      className="gov-input pl-10"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="gov-label">Email</label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-3 top-3 text-gov-muted" />
                    <input
                      type="email"
                      name="email"
                      placeholder="advocate@email.com"
                      className="gov-input pl-10"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="gov-label">Password</label>
                  <div className="relative">
                    <FaLock className="absolute left-3 top-3 text-gov-muted" />
                    <input
                      type="password"
                      name="password"
                      className="gov-input pl-10"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Min 6 characters"
                      required
                      minLength={6}
                    />
                  </div>
                </div>
                <div>
                  <label className="gov-label">Location (City of Practice)</label>
                  <div className="relative">
                    <FaMapMarkerAlt className="absolute left-3 top-3 text-gov-muted" />
                    <input
                      type="text"
                      name="location"
                      placeholder="e.g. New Delhi"
                      className="gov-input pl-10"
                      value={formData.location}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Practice */}
            <div>
              <h3 className="font-serif text-lg font-bold text-gov-navy border-b border-gov-border pb-1 mb-4">
                Practice Details
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="gov-label">Specialisation</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="gov-input"
                    required
                  >
                    <option value="">Select specialisation</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="gov-label">Years of Experience</label>
                  <input
                    type="number"
                    name="experience"
                    min="0"
                    placeholder="e.g. 5"
                    className="gov-input"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="gov-label">Consultation Fees (₹)</label>
                  <input
                    type="number"
                    name="fees"
                    min="0"
                    placeholder="e.g. 2500"
                    className="gov-input"
                    value={formData.fees}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="gov-label">Bar Council Registration ID</label>
                  <div className="relative">
                    <FaIdBadge className="absolute left-3 top-3 text-gov-muted" />
                    <input
                      type="text"
                      name="barId"
                      placeholder="e.g. D/12345/2018"
                      className="gov-input pl-10"
                      value={formData.barId}
                      onChange={handleChange}
                    />
                  </div>
                  <p className="text-[11px] text-gov-muted mt-1">
                    Required for verification by NyayHelp admin team.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gov-cream border border-gov-saffron/40 p-3 rounded text-sm text-gov-navy">
              <strong>Declaration:</strong> I confirm that the information provided
              is true and that I am authorised by the Bar Council of India to
              practise law.
            </div>

            <button
              type="submit"
              disabled={loading}
              className="gov-btn-primary w-full justify-center text-base disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Registration"} <FaArrowRight />
            </button>

            <p className="text-sm text-gov-muted text-center">
              Already registered?{" "}
              <Link to="/lawyerLogin" className="gov-link font-semibold">
                Login as Advocate
              </Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
