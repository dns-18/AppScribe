import tailwindcssAnimate from "tailwindcss-animate"

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        midnight: "#090B0F",
        graphite: "#171B20",
        cobalt: { DEFAULT: "#2563EB", soft: "#5B8DEF", deep: "#1D4ED8", surface: "#101C35" },
        lime: { DEFAULT: "#C6F135", hover: "#D6F75B", active: "#A9D421", ink: "#090B0F" },
        surface: { DEFAULT: "#12151C", elevated: "#191E28" },
        ink: { DEFAULT: "#F5F7FA", secondary: "#929BAA", muted: "#697386" },
        silver: "#D5D9DE",
        line: "#292F3B",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        panel: "0 24px 60px rgba(0,0,0,0.35)",
        cobalt: "0 12px 36px rgba(37,99,235,0.22)",
        card: "0 16px 44px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [tailwindcssAnimate],
}
