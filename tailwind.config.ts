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
        background: "#0f0a1f",
        "card-bg": "#1a142e",
        primary: "#7c3aed",
        accent: "#f97316",
        secondary: "#facc15",
        brutal: "#000000",
      },
      boxShadow: {
        brutal: "4px 4px 0px 0px #000000",
        "brutal-lg": "8px 8px 0px 0px #000000",
        "brutal-accent": "4px 4px 0px 0px #f97316",
        "brutal-primary": "4px 4px 0px 0px #7c3aed",
      },
      borderWidth: {
        3: "3px",
        4: "4px",
      },
    },
  },
  plugins: [],
};
export default config;
