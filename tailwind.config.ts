import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#070708",
        panel: "#101014",
        "panel-soft": "#1A1820",
        line: "rgba(125, 211, 252, 0.16)",
        "line-strong": "rgba(255, 138, 91, 0.32)",
        accent: "#FF8A5B",
        violet: "#FFD166",
        cyan: "#7DD3FC",
        mint: "#5EEAD4",
        amber: {
          DEFAULT: "#FFB02E",
          50: "#FFF7E6",
          100: "#FFE8B5"
        },
        rose: {
          DEFAULT: "#FF4D5F",
          50: "#FFF0F2",
          100: "#FFDADF",
          200: "#FFB8C1"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "Manrope", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "IBM Plex Mono", "ui-monospace", "monospace"]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255, 138, 91, 0.2), 0 26px 90px rgba(255, 112, 67, 0.22)",
        card: "0 24px 80px rgba(0, 0, 0, 0.36)"
      },
      backgroundImage: {
        "accent-gradient":
          "linear-gradient(135deg, #7DD3FC 0%, #FF8A5B 52%, #FFD166 100%)"
      }
    }
  },
  plugins: []
};

export default config;


