/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        card: "24px",
      },
      fontSize: {
        "page-title": ["30px", { lineHeight: "1.2" }],
        "table-head": ["11px", { letterSpacing: "0.08em" }],
        "table-body": ["13px", { lineHeight: "1.4" }],
        "badge": ["11px", { lineHeight: "1" }],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,0.04)",
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.2, 0, 0, 1)",
      },
      transitionDuration: {
        fast: "120ms",
        base: "180ms",
        slow: "220ms",
      },
    },
  },
  safelist: [
    "bg-emerald-50",
    "bg-amber-50",
    "bg-rose-50",
    "text-emerald-700",
    "text-amber-700",
    "text-rose-700",
    "bg-emerald-500",
    "bg-amber-500",
    "bg-rose-500",
  ],
  plugins: [],
};
