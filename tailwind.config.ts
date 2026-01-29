import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#0B132B",
        ocean: "#1C2541",
        steel: "#3A506B",
        sky: "#5BC0BE",
        sand: "#F4F6FB"
      },
      boxShadow: {
        card: "0 16px 40px rgba(11, 19, 43, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
