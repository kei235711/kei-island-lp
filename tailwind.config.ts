import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0A1E3F",
        gold: "#C9A961",
        ivory: "#F8F6F0",
        ink: "#172033"
      },
      fontFamily: {
        serif: ["var(--font-noto-serif-jp)", "serif"],
        sans: ["var(--font-noto-sans-jp)", "sans-serif"]
      },
      boxShadow: {
        luxury: "0 24px 80px rgba(10, 30, 63, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
