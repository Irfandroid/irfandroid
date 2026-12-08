import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./content/**/*.{md,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F6F2",
        surface: "#FFFDF8",
        ink: "#171917",
        muted: "#626963",
        line: "#D3D7D0",
        clay: "#B45B3C",
        "clay-text": "#9D4B2F",
      },
      fontFamily: {
        sans: ["var(--body)", "Arial", "sans-serif"],
        display: ["var(--display)", "Arial", "sans-serif"],
        mono: ["var(--mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        shell: "1400px",
      },
      letterSpacing: {
        editorial: "-0.04em",
      },
    },
  },
  plugins: [typography],
};

export default config;
