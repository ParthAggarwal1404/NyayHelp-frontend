import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaMapMarkerAlt,
  FaArrowRight,
  FaIdBadge,
} from "react-icons/fa";
import { register as apiRegister } from "../api/auth";
import Emblem from "../components/Emblem.jsx";

export default function Signup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    password: "",
    confirm: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirm) {
      return toast.error("Passwords do not match");
    }
    setLoading(true);
    try {
      await apiRegister({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: "CLIENT",
        location: formData.location,
      });
      toast.success("Account created — please log in");
      setTimeout(() => navigate("/login"), 800);
    } catch (err) {
      toast.error(err?.response?.data || err?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main" className="min-h-[80vh] bg-gov-paper py-10">
      <ToastContainer position="top-right" />
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-stretch">
        <aside className="hidden md:flex flex-col justify-center bg-gov-hero text-white rounded-md overflow-hidden shadow-gov-card">
          <div className="p-8">
            <Emblem size={64} className="mb-4" />
            <h2 className="font-serif text-3xl font-bold mb-3">Citizen Registration</h2>
            <p className="text-white/80 leading-relaxed">
              Open a free citizen account on the NyayHelp portal — post cases,
              receive lawyer bids, and consult securely.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FaIdBadge className="mt-0.5 text-gov-saffron" />
                Always free for citizens
              </li>
              <li className="flex items-start gap-2">
                <FaIdBadge className="mt-0.5 text-gov-saffron" />
                Post anonymously when needed
              </li>
              <li className="flex items-start gap-2">
                <FaIdBadge className="mt-0.5 text-gov-saffron" />
                Multilingual support
              </li>
            </ul>
          </div>
          <div className="gov-tricolor-strip" />
        </aside>

        <section className="bg-white border border-gov-border rounded-md shadow-gov-card overflow-hidden">
          <div className="bg-gov-navy text-white px-6 py-3 flex items-center justify-between">
            <h1 className="font-serif text-xl font-bold">Create Citizen Account</h1>
            <span className="text-xs uppercase tracking-wider text-gov-saffron">
              Step 1 of 1
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
            <div className="bg-gov-cream border border-gov-saffron/40 rounded p-3 text-sm text-gov-navy flex items-center justify-between">
              <span>Are you an advocate?</span>
              <Link to="/lawyerSignup" className="font-semibold underline">
                Lawyer Registration
              </Link>
            </div>

            <div>
              <label className="gov-label">Full Name (as on ID)</label>
              <div className="relative">
                <FaUser className="absolute left-3 top-3 text-gov-muted" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="gov-input pl-10"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            <div>
              <label className="gov-label">Email Address</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-3 text-gov-muted" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="gov-input pl-10"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="gov-label">City / Location</label>
              <div className="relative">
                <FaMapMarkerAlt className="absolute left-3 top-3 text-gov-muted" />
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="gov-input pl-10"
                  placeholder="e.g. New Delhi"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="gov-label">Password</label>
                <div className="relative">
                  <FaLock className="absolute left-3 top-3 text-gov-muted" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="gov-input pl-10"
                    placeholder="Min 6 characters"
                    required
                    minLength={6}
                  />
                </div>
              </div>
              <div>
                <label className="gov-label">Confirm Password</label>
                <div className="relative">
                  <FaLock className="absolute left-3 top-3 text-gov-muted" />
                  <input
                    type="password"
                    name="confirm"
                    value={formData.confirm}
                    onChange={handleChange}
                    className="gov-input pl-10"
                    placeholder="Repeat password"
                    required
                    minLength={6}
                  />
                </div>
              </div>
            </div>

            <p className="text-xs text-gov-muted">
              By registering you agree to NyayHelp&apos;s{" "}
              <a href="#" className="gov-link">Terms of Use</a> &amp;{" "}
              <a href="#" className="gov-link">Privacy Policy</a>.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="gov-btn-primary w-full justify-center text-base disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"} <FaArrowRight />
            </button>

            <p className="text-sm text-gov-muted text-center">
              Already have an account?{" "}
              <Link to="/login" className="gov-link font-semibold">
                Sign in
              </Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
