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
        enpos: {
          green: "#2D6A4F",
          "green-light": "#40916C",
          "green-pale": "#74C69D",
          "green-mist": "#D8F3DC",
          cream: "#F8F4EE",
          "cream-dark": "#EDE8DF",
          earth: "#6B4F3A",
          "earth-light": "#A07850",
          charcoal: "#1A1A1A",
          warm: "#FAF7F2",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-lato)", "sans-serif"],
        accent: ["var(--font-dancing)", "cursive"],
      },
      backgroundImage: {
        "leaf-pattern": "url('/leaf-pattern.svg')",
      },
    },
  },
  plugins: [],
};

export default config;
