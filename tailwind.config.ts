import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brick: {
          DEFAULT: "#8B4A45",
          dark: "#6B302B"
        },
        ivory: "#FAF8F7",
        gold: "#C8A97E",
        ink: "#202020"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      maxWidth: {
        content: "1280px"
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(107, 48, 43, 0.12)",
        "glass-lg": "0 20px 60px -10px rgba(107, 48, 43, 0.25)",
        gold: "0 4px 20px 0 rgba(200, 169, 126, 0.25)"
      },
      backdropBlur: {
        glass: "16px"
      },
      borderRadius: {
        xl2: "1.75rem"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.8s ease forwards",
        shimmer: "shimmer 2.5s infinite linear",
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
