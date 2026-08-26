import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Primary: Deep Navy — trustworthy, professional fintech
        brand: {
          50:  "#eef1f8",
          100: "#d5dcef",
          200: "#acb9de",
          300: "#8296ce",
          400: "#5873bd",
          500: "#2e51ac",
          600: "#243f8a",
          700: "#1B2A4A", // ← PRIMARY: Deep navy
          800: "#152239",
          900: "#0e1929",
          950: "#070e18",
        },
        // Accent: Muted Gold — premium, editorial
        accent: {
          50:  "#fdf8ed",
          100: "#faefd4",
          200: "#f4dda9",
          300: "#edc97e",
          400: "#e6b553",
          500: "#C89B3C", // ← ACCENT: Muted gold
          600: "#a67e30",
          700: "#846225",
          800: "#62481b",
          900: "#402f11",
          950: "#201708",
        },
        // Background: Off-white paper
        paper: {
          DEFAULT: "#FAF7F0",
          dark:    "#F3EFE6",
        },
        // Neutral: slightly warm slate for on-paper text
        ink: {
          DEFAULT: "#1A1A1A",
          muted:   "#4A4A4A",
          subtle:  "#7A7A7A",
          faint:   "#A8A8A8",
          border:  "#E2DDD6",
        },
        // Keep a minimal slate for dark surfaces
        slate: {
          850: "#172033",
          950: "#090d16",
        },
      },
      fontFamily: {
        sans:    ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        heading: ["Plus Jakarta Sans", "Outfit", "system-ui", "sans-serif"],
        mono:    ["JetBrains Mono", "Fira Code", "Consolas", "monospace"],
      },
      boxShadow: {
        glow:     "0 0 20px -4px rgba(27, 42, 74, 0.20)",
        "glow-gold": "0 0 20px -4px rgba(200, 155, 60, 0.25)",
        card:     "0 4px 20px -2px rgba(27, 42, 74, 0.06), 0 2px 6px -1px rgba(27, 42, 74, 0.04)",
        elevated: "0 20px 25px -5px rgba(27, 42, 74, 0.10), 0 8px 10px -6px rgba(27, 42, 74, 0.06)",
      },
      animation: {
        "fade-in":  "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.35s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%":   { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
