import React from "react";

// Stylised Ashoka Chakra (24 spokes) — used in headers as a govt-style mark.
export function AshokaChakra({ size = 36, className = "" }) {
  const spokes = Array.from({ length: 24 });
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="45" fill="none" stroke="#0a3a6e" strokeWidth="3" />
      <circle cx="50" cy="50" r="6" fill="#0a3a6e" />
      {spokes.map((_, i) => (
        <line
          key={i}
          x1="50"
          y1="50"
          x2="50"
          y2="8"
          stroke="#0a3a6e"
          strokeWidth="1.4"
          transform={`rotate(${(360 / 24) * i} 50 50)`}
        />
      ))}
    </svg>
  );
}

// Compact emblem mark for the page header. Stylised scales of justice
// inside a navy roundel with a saffron + green ring — official, dignified feel.
export default function Emblem({ size = 56, className = "" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      aria-label="NyayHelp emblem"
    >
      <defs>
        <linearGradient id="govRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF9933" />
          <stop offset="100%" stopColor="#138808" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill="url(#govRing)" />
      <circle cx="60" cy="60" r="48" fill="#0a3a6e" />
      <circle cx="60" cy="60" r="44" fill="none" stroke="#FFF8E7" strokeWidth="1" />

      {/* Scales of justice */}
      <g stroke="#FFF8E7" strokeWidth="2.2" fill="none" strokeLinecap="round">
        <line x1="60" y1="34" x2="60" y2="86" />
        <line x1="40" y1="46" x2="80" y2="46" />
        {/* Left pan */}
        <path d="M32 50 Q40 64 48 50" />
        <line x1="40" y1="46" x2="40" y2="50" />
        {/* Right pan */}
        <path d="M72 50 Q80 64 88 50" />
        <line x1="80" y1="46" x2="80" y2="50" />
        {/* Base */}
        <line x1="50" y1="86" x2="70" y2="86" />
      </g>
    </svg>
  );
}
