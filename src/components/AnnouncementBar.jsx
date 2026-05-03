import React from "react";
import { FaBullhorn } from "react-icons/fa";

const NOTICES = [
  "New: AI-powered case categorisation now live for faster lawyer matching.",
  "Verified Lawyer Network — onboarding open for advocates registered with State Bar Councils.",
  "Free legal aid camps scheduled in Delhi, Mumbai, Bengaluru — register on the portal.",
  "Tele-Law: Get connected to a lawyer over video — Helpline 1800-11-1234.",
  "Emergency Escalation now available for victims of harassment, dowry & cyber-fraud.",
];

export default function AnnouncementBar() {
  const all = [...NOTICES, ...NOTICES];
  return (
    <div className="bg-gov-saffron/15 border-y border-gov-saffron/40">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-3 overflow-hidden">
        <div className="shrink-0 inline-flex items-center gap-1.5 bg-gov-saffron text-gov-navy-dark font-bold px-3 py-1 rounded text-xs uppercase tracking-wide">
          <FaBullhorn /> What&apos;s New
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="gov-ticker whitespace-nowrap text-sm text-gov-navy">
            {all.map((n, i) => (
              <span key={i} className="px-8 inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gov-saffron" />
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
