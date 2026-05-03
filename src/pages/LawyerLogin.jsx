import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { FaEnvelope, FaLock, FaArrowRight, FaGavel, FaShieldAlt } from "react-icons/fa";
import { login as apiLogin, me as apiMe } from "../api/auth";
import { useAuthStore } from "../store/useAuthStore";
import Emblem from "../components/Emblem.jsx";

export default function LawyerLogin() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { token } = await apiLogin(formData.email, formData.password);
      localStorage.setItem("token", token);
      const user = await apiMe();
      if (user.role !== "LAWYER") {
        toast.error("This account is not registered as an advocate.");
        localStorage.removeItem("token");
        setLoading(false);
        return;
      }
      setAuth(token, user);
      toast.success(`Welcome, Adv. ${user.name}`);
      setTimeout(() => navigate("/lawyer/dashboard"), 600);
    } catch (err) {
      toast.error(err?.response?.data || err?.message || "Login failed");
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
            <h2 className="font-serif text-3xl font-bold mb-3">Advocate Portal</h2>
            <p className="text-white/80 leading-relaxed">
              Sign in to view matching cases in your specialisation, place bids,
              and chat with hired clients.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FaShieldAlt className="mt-0.5 text-gov-saffron" />
                Bar Council registration verified
              </li>
              <li className="flex items-start gap-2">
                <FaShieldAlt className="mt-0.5 text-gov-saffron" />
                Bid on cases matching your specialisation
              </li>
              <li className="flex items-start gap-2">
                <FaShieldAlt className="mt-0.5 text-gov-saffron" />
                Build your verified public profile
              </li>
            </ul>
          </div>
          <div className="gov-tricolor-strip" />
        </aside>

        <section className="bg-white border border-gov-border rounded-md shadow-gov-card overflow-hidden">
          <div className="bg-gov-navy text-white px-6 py-3 flex items-center justify-between">
            <h1 className="font-serif text-xl font-bold flex items-center gap-2">
              <FaGavel className="text-gov-saffron" /> Advocate Login
            </h1>
            <span className="text-xs uppercase tracking-wider text-gov-saffron">
              Bar Council Verified
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
            <div>
              <label className="gov-label">Registered Email</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-3 text-gov-muted" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="advocate@email.com"
                  className="gov-input pl-10"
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
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="gov-input pl-10"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="gov-btn-primary w-full justify-center text-base disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Sign In"} <FaArrowRight />
            </button>

            <div className="border-t border-gov-border pt-3 space-y-1 text-sm text-center">
              <p className="text-gov-muted">
                New to NyayHelp?{" "}
                <Link to="/lawyerSignup" className="gov-link font-semibold">
                  Register as Advocate
                </Link>
              </p>
              <p className="text-gov-muted text-xs">
                Are you a citizen?{" "}
                <Link to="/login" className="gov-link">Login here</Link>
              </p>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
