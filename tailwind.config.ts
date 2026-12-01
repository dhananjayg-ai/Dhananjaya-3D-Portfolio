import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    colors: { ink: "#070914", panel: "#101426", electric: "#70e1ff", violet: "#9b8cff" },
    boxShadow: { glow: "0 0 50px rgba(112,225,255,.16)" }
  }},
  plugins: []
};
export default config;
