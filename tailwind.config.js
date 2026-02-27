/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Prenovi Color Palette
        navy: {
          50: "#f0f2f6",
          100: "#d9dfe9",
          200: "#b3bfd3",
          300: "#8da0bd",
          400: "#5e7a9e",
          500: "#3d5b80",
          600: "#2d4566",
          700: "#1B2A4A", // Primary — Deep Navy
          800: "#142038",
          900: "#0d1625",
          950: "#070b13",
        },
        terra: {
          50: "#fdf3ee",
          100: "#fae3d8",
          200: "#f4c6b0",
          300: "#eda385",
          400: "#C9704A", // Primary — Warm Terracotta
          500: "#b55d38",
          600: "#9a4a2c",
          700: "#7d3b23",
          800: "#642f1c",
          900: "#4a2315",
          950: "#2d150c",
        },
        cream: {
          50: "#FDFCFA",
          100: "#F5F0E8", // Primary — Soft Cream
          200: "#EBE4D8",
          300: "#DDD4C4",
          400: "#C9BEA9",
          500: "#B3A68E",
        },
        sage: {
          50: "#f0f5f1",
          100: "#d9e8dc",
          200: "#b5d1ba",
          300: "#7A9E7E", // Primary — Sage Green
          400: "#6b8e6f",
          500: "#5a7c5e",
          600: "#49664c",
          700: "#3b523d",
          800: "#2d3e2f",
          900: "#1f2b21",
          950: "#111711",
        },
        white: "#FFFFFF", // Primary — Pure White
        // Utility status colors using the palette
        success: {
          400: "#93c498",
          500: "#7A9E7E", // Sage green as success
          600: "#5a7c5e",
        },
        warning: {
          400: "#eda385",
          500: "#C9704A", // Terracotta as warning
          600: "#9a4a2c",
        },
        danger: {
          400: "#F87171",
          500: "#DC2626",
          600: "#991B1B",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 15px -3px rgba(27, 42, 74, 0.07), 0 10px 20px -2px rgba(27, 42, 74, 0.04)",
        card: "0 1px 3px rgba(27, 42, 74, 0.06), 0 1px 2px rgba(27, 42, 74, 0.04)",
        elevated:
          "0 10px 40px -10px rgba(27, 42, 74, 0.12)",
      },
    },
  },
  plugins: [],
};
