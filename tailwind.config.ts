import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light mode
        light: {
          bg: "#FAFAFA",
          card: "#FFFFFF",
          text: "#111111",
          border: "#E5E7EB",
          accent: {
            DEFAULT: "#6366F1", // Indigo
            violet: "#8B5CF6",
            cyan: "#06B6D4",
          },
        },
        // Dark mode
        dark: {
          bg: "#0B0B0C",
          card: "#121214",
          text: "#EDEDED",
          border: "#1F2937",
          accent: {
            DEFAULT: "#818CF8", // Cool blue
            purple: "#A78BFA",
          },
        },
        // Trust indicators (neutral tones)
        trust: {
          low: "#10B981", // Soft green
          medium: "#F59E0B", // Amber
          flagged: "#EF4444", // Soft red (but used sparingly)
        },
      },
      fontFamily: {
        sans: ["var(--font-playfair)", "serif"],
        serif: ["var(--font-playfair)", "serif"],
        default: ["var(--font-playfair)", "serif"],
      },
      fontSize: {
        h1: ["32px", { lineHeight: "1.2", fontWeight: "500" }],
        "h1-lg": ["36px", { lineHeight: "1.2", fontWeight: "500" }],
        h2: ["24px", { lineHeight: "1.3", fontWeight: "500" }],
        "h2-lg": ["28px", { lineHeight: "1.3", fontWeight: "500" }],
        h3: ["18px", { lineHeight: "1.4", fontWeight: "500" }],
        "h3-lg": ["20px", { lineHeight: "1.4", fontWeight: "500" }],
        body: ["15px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-lg": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        subtext: ["12px", { lineHeight: "1.5", fontWeight: "300" }],
        "subtext-lg": ["13px", { lineHeight: "1.5", fontWeight: "300" }],
      },
      borderRadius: {
        DEFAULT: "8px",
        md: "10px",
        lg: "12px",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      transitionProperty: {
        "opacity-transform": "opacity, transform",
      },
      transitionDuration: {
        "200": "200ms",
      },
    },
  },
  plugins: [],
};

export default config;

