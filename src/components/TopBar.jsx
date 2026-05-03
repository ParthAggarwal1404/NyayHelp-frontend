import React from "react";
import { useTranslation } from "react-i18next";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import i18n from "../i18n/i18n";

export default function TopBar() {
  const { t } = useTranslation();

  const setLang = (lng) => {
    localStorage.setItem("language", lng);
    i18n.changeLanguage(lng);
  };

  const setFontSize = (kind) => {
    const html = document.documentElement;
    if (kind === "+") html.style.fontSize = "112.5%";
    else if (kind === "-") html.style.fontSize = "87.5%";
    else html.style.fontSize = "100%";
  };

  return (
    <div className="bg-gov-navy-dark text-white text-xs">
      <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-4">
          <a
            href="#main"
            className="opacity-90 hover:opacity-100 hover:underline focus:outline-none focus:ring-2 focus:ring-gov-saffron rounded px-1"
          >
            Skip to Main Content
          </a>
          <span className="hidden sm:inline opacity-60">|</span>
          <a href="tel:1800111234" className="hidden sm:inline-flex items-center gap-1 hover:underline">
            <FaPhoneAlt className="text-gov-saffron" /> Helpline 1800-11-1234
          </a>
          <span className="hidden md:inline opacity-60">|</span>
          <a href="mailto:support@nyayhelp.in" className="hidden md:inline-flex items-center gap-1 hover:underline">
            <FaEnvelope className="text-gov-saffron" /> support@nyayhelp.in
          </a>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" aria-label="Font size">
            <button
              onClick={() => setFontSize("-")}
              className="px-1.5 hover:bg-white/10 rounded text-[11px]"
              aria-label="Decrease font size"
            >
              A-
            </button>
            <button
              onClick={() => setFontSize("0")}
              className="px-1.5 hover:bg-white/10 rounded"
              aria-label="Reset font size"
            >
              A
            </button>
            <button
              onClick={() => setFontSize("+")}
              className="px-1.5 hover:bg-white/10 rounded text-[14px]"
              aria-label="Increase font size"
            >
              A+
            </button>
          </div>
          <span className="opacity-60">|</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setLang("en")}
              className={`px-2 py-0.5 rounded ${
                i18n.language === "en" ? "bg-gov-saffron text-gov-navy-dark font-semibold" : "hover:bg-white/10"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("hi")}
              className={`px-2 py-0.5 rounded ${
                i18n.language === "hi" ? "bg-gov-saffron text-gov-navy-dark font-semibold" : "hover:bg-white/10"
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
