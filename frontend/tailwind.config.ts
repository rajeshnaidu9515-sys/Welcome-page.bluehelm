import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./config/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: "#030712",
          900: "#070D1D",
          800: "#0D172E",
          700: "#152342",
        },
        tealAccent: {
          300: "#5EEAD4",
          400: "#2DD4BF",
          500: "#14B8A6",
          600: "#0D9488",
        },
        cyanAccent: {
          300: "#67E8F9",
          400: "#22D3EE",
          500: "#06B6D4",
        },
      },
      fontFamily: {
        display: [
          '"Segoe UI Variable Display"',
          "Inter",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        mono: [
          '"Cascadia Code"',
          "Consolas",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      boxShadow: {
        "teal-glow": "0 0 36px -10px rgba(20, 184, 166, 0.4)",
        "cyan-glow": "0 0 36px -10px rgba(34, 211, 238, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
