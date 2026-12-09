import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#173D73",
          secondary: "#245A9A",
          accent: "#D8323F",
          light: "#F5F7FA",
          dark: "#172033",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(23, 61, 115, 0.08)",
        elevated: "0 20px 40px -15px rgba(23, 61, 115, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
