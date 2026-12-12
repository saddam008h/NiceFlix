/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    screens: {
      xs: "300px",
      ...defaultTheme.screens,
    },
    extend: {
      opacity: {
        15: "0.15",
        35: "0.35",
        65: "0.65",
        85: "0.85",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
      },
      boxShadow: {
        glow: "0 10px 30px -10px rgba(124, 92, 255, 0.55)",
        "glow-lg": "0 20px 50px -15px rgba(124, 92, 255, 0.6)",
        card: "0 18px 40px -18px rgba(0, 0, 0, 0.9)",
      },
      width: {
        "card-x-small": "calc(33.33% - 7.33326px)",
        "card-small": "calc(8.5% - 18px)",
        "card-large": "calc(20% - 14.4px)",
      },
      colors: {
        // Surfaces (names kept so every existing component picks up the new theme)
        nav: "#0B1020",
        background: "#070A13",
        card: "#111829",
        tabs: "#1A2238",
        "tab-active": "#252F4A",
        ink: {
          950: "#070A13",
          900: "#0B1020",
          800: "#111829",
          700: "#1A2238",
          600: "#252F4A",
          500: "#36415F",
        },
        brand: {
          50: "#F2EFFF",
          100: "#E4DEFF",
          200: "#CBBEFF",
          300: "#AD99FF",
          400: "#9479FF",
          500: "#7C5CFF",
          600: "#6A45F5",
          700: "#5A36D6",
        },
        aqua: {
          300: "#67E8F9",
          400: "#22D3EE",
          500: "#06B6D4",
        },
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #7C5CFF 0%, #22D3EE 100%)",
      },
    },
  },
  plugins: [require("daisyui")],

  daisyui: {
    themes: [
      {
        nextwatch: {
          primary: "#7C5CFF",
          "primary-focus": "#6A45F5",
          "primary-content": "#FFFFFF",
          secondary: "#22D3EE",
          "secondary-focus": "#06B6D4",
          "secondary-content": "#04121A",
          accent: "#FBBF24",
          "accent-content": "#1A1200",
          neutral: "#1A2238",
          "neutral-focus": "#252F4A",
          "neutral-content": "#E2E8F0",
          "base-100": "#070A13",
          "base-200": "#0B1020",
          "base-300": "#111829",
          "base-content": "#CBD5E1",
          info: "#38BDF8",
          success: "#34D399",
          warning: "#FBBF24",
          error: "#F87171",
          "--rounded-box": "1rem",
          "--rounded-btn": "0.75rem",
          "--rounded-badge": "1rem",
          "--animation-btn": "0.2s",
          "--btn-text-case": "none",
          "--btn-focus-scale": "0.98",
          "--tab-radius": "0.5rem",
        },
      },
    ],
  },
};
