import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        horazion: {
          red: "#B6192E",
          black: "#000000",
          grey: "#545454",
          white: "#FFFFFF",
          bg: "#E6E6E6",
        },
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
      borderRadius: {
        'pill': '40px',
        'mega': '30px',
        'inner-card': '22px',
      },
    },
  },
  plugins: [],
};
export default config;