import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaBars, FaTimes, FaUserCircle, FaSignOutAlt, FaChevronDown } from "react-icons/fa";
import TopBar from "./TopBar.jsx";
import Emblem from "./Emblem.jsx";
import { useAuthStore } from "../store/useAuthStore";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { token, user, logout } = useAuthStore();

  const isAuth = !!token && !!user;
  const isLawyer = user?.role === "LAWYER";
  const dashboardPath = isLawyer ? "/lawyer/dashboard" : "/client/dashboard";

  const navLinks = [
    { to: "/", label: "Home", end: true },
    { to: "/lawyers", label: "Find a Lawyer" },
    { to: "/ipc", label: "IPC Database" },
    { to: "/article", label: "Legal Articles" },
    { to: "/about", label: "About Us" },
  ];
  if (isAuth && !isLawyer) navLinks.splice(2, 0, { to: "/post-case", label: "Post Case" });
  if (isAuth) navLinks.splice(2, 0, { to: dashboardPath, label: "Dashboard" });

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `px-3 py-2 text-sm font-medium border-b-2 transition ${
      isActive
        ? "border-gov-saffron text-gov-saffron"
        : "border-transparent text-white/90 hover:text-white hover:border-white/40"
    }`;

  return (
    <header className="w-full sticky top-0 z-50 shadow-sm">
      <TopBar />

      {/* Emblem header */}
      <div className="bg-white border-b border-gov-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <Emblem size={56} />
            <div>
              <h1 className="font-serif text-xl md:text-2xl font-bold text-gov-navy leading-none">
                Nyay<span className="text-gov-saffron">Help</span>
              </h1>
              <p className="text-[11px] md:text-xs text-gov-muted mt-1 font-medium tracking-wide uppercase">
                AI-Powered Legal Aid &amp; Justice Portal
              </p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-2 text-right">
            <div className="text-xs text-gov-muted leading-tight">
              <p className="font-semibold text-gov-navy">An Initiative for</p>
              <p>Accessible Legal Justice in India</p>
            </div>
            <div className="w-px h-10 bg-gov-border mx-2" />
            <div className="flex flex-col items-center text-[10px] font-bold tracking-widest">
              <span className="text-gov-saffron">सत्यमेव</span>
              <span className="text-gov-green">जयते</span>
            </div>
          </div>

          {/* Mobile button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gov-navy p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-gov-navy">
        <div className="max-w-7xl mx-auto px-4 hidden md:flex items-center justify-between">
          <div className="flex items-stretch">
            {navLinks.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2 py-1.5">
            {isAuth ? (
              <div className="relative group">
                <button className="flex items-center gap-2 text-white px-3 py-1.5 rounded hover:bg-white/10">
                  <FaUserCircle className="text-gov-saffron text-xl" />
                  <span className="text-sm">{user.name?.split(" ")[0]}</span>
                  <FaChevronDown className="text-[10px]" />
                </button>
                <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded shadow-lg border border-gov-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                  <div className="px-3 py-2 border-b border-gov-border">
                    <p className="text-sm font-semibold text-gov-navy">{user.name}</p>
                    <p className="text-xs text-gov-muted">{user.email}</p>
                    <span className="gov-badge mt-1 bg-gov-cream border-gov-saffron/40 text-gov-navy">
                      {user.role}
                    </span>
                  </div>
                  <Link
                    to={dashboardPath}
                    className="block px-3 py-2 text-sm text-gov-text hover:bg-gov-paper"
                  >
                    Dashboard
                  </Link>
                  {!isLawyer && (
                    <Link
                      to="/post-case"
                      className="block px-3 py-2 text-sm text-gov-text hover:bg-gov-paper"
                    >
                      Post New Case
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left flex items-center gap-2 px-3 py-2 text-sm text-red-700 hover:bg-red-50 border-t border-gov-border"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm text-white px-3 py-1.5 rounded hover:bg-white/10"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="text-sm bg-gov-saffron text-gov-navy-dark font-semibold px-4 py-1.5 rounded hover:bg-gov-saffron-dark hover:text-white transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
      <div className="gov-tricolor-strip" />

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gov-border">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded text-sm text-gov-text hover:bg-gov-paper hover:text-gov-navy"
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-gov-border">
              {isAuth ? (
                <div className="space-y-2">
                  <p className="text-sm">
                    Signed in as{" "}
                    <span className="font-semibold text-gov-navy">{user.name}</span>
                  </p>
                  <button
                    onClick={handleLogout}
                    className="gov-btn-outline w-full justify-center"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="gov-btn-outline flex-1 justify-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsOpen(false)}
                    className="gov-btn-saffron flex-1 justify-center"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
