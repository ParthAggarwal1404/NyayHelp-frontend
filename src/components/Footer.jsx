import React from "react";
import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaTwitter,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import Emblem from "./Emblem.jsx";

export default function Footer() {
  return (
    <footer className="mt-16 bg-gov-navy-dark text-white/85">
      <div className="gov-tricolor-strip" />

      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <Emblem size={48} />
            <div>
              <h3 className="font-serif text-xl font-bold text-white">NyayHelp</h3>
              <p className="text-xs text-white/60">Legal Aid &amp; Justice Portal</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/70">
            An AI-powered initiative to make verified legal assistance accessible,
            transparent, and affordable to every citizen of India.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <a aria-label="Twitter" href="#" className="bg-white/10 hover:bg-gov-saffron hover:text-gov-navy-dark p-2 rounded transition">
              <FaTwitter />
            </a>
            <a aria-label="Facebook" href="#" className="bg-white/10 hover:bg-gov-saffron hover:text-gov-navy-dark p-2 rounded transition">
              <FaFacebookF />
            </a>
            <a aria-label="YouTube" href="#" className="bg-white/10 hover:bg-gov-saffron hover:text-gov-navy-dark p-2 rounded transition">
              <FaYoutube />
            </a>
            <a aria-label="LinkedIn" href="#" className="bg-white/10 hover:bg-gov-saffron hover:text-gov-navy-dark p-2 rounded transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wider border-b border-white/20 pb-2">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-gov-saffron">Home</Link></li>
            <li><Link to="/lawyers" className="hover:text-gov-saffron">Find a Lawyer</Link></li>
            <li><Link to="/post-case" className="hover:text-gov-saffron">Post Your Case</Link></li>
            <li><Link to="/article" className="hover:text-gov-saffron">Legal Articles</Link></li>
            <li><Link to="/ipc" className="hover:text-gov-saffron">IPC Database</Link></li>
            <li><Link to="/about" className="hover:text-gov-saffron">About Us</Link></li>
          </ul>
        </div>

        {/* For Lawyers */}
        <div>
          <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wider border-b border-white/20 pb-2">
            For Advocates
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/lawyerSignup" className="hover:text-gov-saffron">Lawyer Registration</Link></li>
            <li><Link to="/lawyerLogin" className="hover:text-gov-saffron">Lawyer Login</Link></li>
            <li><a href="#" className="hover:text-gov-saffron">Verification Process</a></li>
            <li><a href="#" className="hover:text-gov-saffron">Bar Council Guidelines</a></li>
            <li><a href="#" className="hover:text-gov-saffron">Code of Conduct</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wider border-b border-white/20 pb-2">
            Contact &amp; Helplines
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <FaPhoneAlt className="mt-1 text-gov-saffron shrink-0" />
              <div>
                <p className="font-semibold text-white">Toll-Free Helpline</p>
                <a href="tel:1800111234" className="hover:text-gov-saffron">1800-11-1234</a>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <FaEnvelope className="mt-1 text-gov-saffron shrink-0" />
              <div>
                <p className="font-semibold text-white">Email</p>
                <a href="mailto:support@nyayhelp.in" className="hover:text-gov-saffron">support@nyayhelp.in</a>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <FaMapMarkerAlt className="mt-1 text-gov-saffron shrink-0" />
              <div>
                <p className="font-semibold text-white">Address</p>
                <p>The NorthCap University, Gurugram, Haryana 122001</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/60">
          <p>© {new Date().getFullYear()} NyayHelp. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gov-saffron">Privacy Policy</a>
            <a href="#" className="hover:text-gov-saffron">Terms of Use</a>
            <a href="#" className="hover:text-gov-saffron">Accessibility</a>
            <a href="#" className="hover:text-gov-saffron">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
