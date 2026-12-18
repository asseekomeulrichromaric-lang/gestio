import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { brand: { 50: "#eefaf5", 100: "#d5f3e6", 500: "#10a36c", 600: "#0b855a", 700: "#0a6b4a", 900: "#0b2e24" } } } },
  plugins: [],
};
export default config;
