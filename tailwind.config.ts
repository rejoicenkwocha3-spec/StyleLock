import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#111114", brand: "#F0283C", brandDark: "#C81E31", mist: "#F2F2F4", sand: "#FBBF7C" },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
      letterSpacing: { eyebrow: "0.3em" },
    },
  },
  plugins: [],
} satisfies Config;
