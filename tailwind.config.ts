import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        noko: {
          black: "#1A1A1A",
          charcoal: "#141414",
          cream: "#F5F0E8",
          pink: "#E8B4B8",
          "pink-dark": "#D4A5A5",
          green: "#2D4739",
          "green-dark": "#1E3028",
          amber: "#C9A66B",
          "amber-light": "#D4B67A",
          red: "#B33A3A",
          "red-dark": "#8F2E2E",
          muted: "#6B6B6B",
          "muted-light": "#8A8A8A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Anton", "Impact", "sans-serif"],
        body: ["var(--font-body)", "Inter", "sans-serif"],
      },
      fontSize: {
        "hero": ["clamp(5rem,14vw,15rem)", { lineHeight: "0.85" }],
      },
      animation: {
        "grain": "grain 8s steps(10) infinite",
        "float": "float 6s ease-in-out infinite",
        "marquee": "marquee 20s linear infinite",
        "gradient-shift": "gradient-shift 6s ease infinite",
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -3%)" },
          "20%": { transform: "translate(3%, 1%)" },
          "30%": { transform: "translate(-1%, 4%)" },
          "40%": { transform: "translate(4%, -2%)" },
          "50%": { transform: "translate(-3%, 3%)" },
          "60%": { transform: "translate(2%, -4%)" },
          "70%": { transform: "translate(-4%, 1%)" },
          "80%": { transform: "translate(1%, 3%)" },
          "90%": { transform: "translate(3%, -1%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
