import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaArrowRight, FaUserShield } from "react-icons/fa";
import { login as apiLogin, me as apiMe } from "../api/auth";
import { useAuthStore } from "../store/useAuthStore";
import Emblem from "../components/Emblem.jsx";

export default function Login() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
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
      setAuth(token, user);
      toast.success(`Welcome back, ${user.name}!`);
      setTimeout(() => {
        navigate(user.role === "LAWYER" ? "/lawyer/dashboard" : "/client/dashboard");
      }, 600);
    } catch (err) {
      toast.error(err?.response?.data || err?.message || "Login failed");
      setLoading(false);
    }
  };

  return (
    <main id="main" className="min-h-[80vh] bg-gov-paper py-10">
      <ToastContainer position="top-right" />
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-stretch">
        {/* Left side info */}
        <aside className="hidden md:flex flex-col justify-center bg-gov-hero text-white rounded-md overflow-hidden shadow-gov-card">
          <div className="p-8">
            <Emblem size={64} className="mb-4" />
            <h2 className="font-serif text-3xl font-bold mb-3">Citizen Login</h2>
            <p className="text-white/80 leading-relaxed">
              Sign in to track your cases, view bids from advocates, and securely
              chat with your lawyer.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FaUserShield className="mt-0.5 text-gov-saffron" />
                Bar-Council verified advocates only
              </li>
              <li className="flex items-start gap-2">
                <FaUserShield className="mt-0.5 text-gov-saffron" />
                End-to-end encrypted client-lawyer chat
              </li>
              <li className="flex items-start gap-2">
                <FaUserShield className="mt-0.5 text-gov-saffron" />
                Free helpline 1800-11-1234
              </li>
            </ul>
          </div>
          <div className="gov-tricolor-strip" />
        </aside>

        {/* Form */}
        <section className="bg-white border border-gov-border rounded-md shadow-gov-card overflow-hidden">
          <div className="bg-gov-navy text-white px-6 py-3 flex items-center justify-between">
            <h1 className="font-serif text-xl font-bold">Sign In to Your Account</h1>
            <span className="text-xs uppercase tracking-wider text-gov-saffron">Citizen Portal</span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
            <div className="flex items-center bg-gov-cream border border-gov-saffron/40 rounded p-3 text-sm text-gov-navy">
              <FaUserShield className="text-gov-saffron text-lg mr-2" />
              Are you an advocate?{" "}
              <Link to="/lawyerLogin" className="ml-1 font-semibold underline">
                Lawyer Login
              </Link>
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
                  placeholder="you@example.com"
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
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="gov-input pl-10 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gov-muted hover:text-gov-navy"
                  aria-label="Toggle password"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="gov-btn-primary w-full justify-center text-base disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Sign In"} <FaArrowRight />
            </button>

            <p className="text-sm text-gov-muted text-center">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="gov-link font-semibold">
                Register here
              </Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
