import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "gov-navy": "#0a3a6e",
        "gov-navy-dark": "#062a52",
        "gov-navy-light": "#1c5aa3",
        "gov-saffron": "#FF9933",
        "gov-saffron-dark": "#cc7a29",
        "gov-green": "#138808",
        "gov-green-dark": "#0f6b06",
        "gov-cream": "#FFF8E7",
        "gov-paper": "#FAFAF7",
        "gov-gold": "#B8860B",
        "gov-text": "#1a1a1a",
        "gov-muted": "#5b5b5b",
        "gov-border": "#d9d9d9",
      },
      fontFamily: {
        gov: ['"Noto Sans"', '"Noto Sans Devanagari"', "system-ui", "sans-serif"],
        serif: ['"Noto Serif"', "Georgia", "serif"],
      },
      backgroundImage: {
        "gov-tricolor":
          "linear-gradient(180deg, #FF9933 0%, #FF9933 33.3%, #ffffff 33.3%, #ffffff 66.6%, #138808 66.6%, #138808 100%)",
        "gov-hero":
          "linear-gradient(135deg, #0a3a6e 0%, #062a52 100%)",
      },
      boxShadow: {
        "gov-card": "0 1px 3px rgba(10,58,110,0.08), 0 1px 2px rgba(10,58,110,0.06)",
        "gov-card-hover": "0 8px 24px rgba(10,58,110,0.15)",
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        gov: {
          primary: "#0a3a6e",
          "primary-content": "#ffffff",
          secondary: "#FF9933",
          "secondary-content": "#1a1a1a",
          accent: "#138808",
          "accent-content": "#ffffff",
          neutral: "#1a1a1a",
          "base-100": "#ffffff",
          "base-200": "#f5f5f0",
          "base-300": "#e6e6df",
          "base-content": "#1a1a1a",
          info: "#1c5aa3",
          success: "#138808",
          warning: "#FF9933",
          error: "#b91c1c",
        },
      },
    ],
    darkTheme: false,
  },
};
