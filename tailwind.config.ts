import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090d18",
        panel: "#101725",
        line: "#273247",
        mist: "#a6b3c9",
        signal: "#79e6bd",
        violet: "#a9a0ff",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0, 0, 0, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
