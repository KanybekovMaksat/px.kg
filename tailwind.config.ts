import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        // px.kg brand + semantic exact tints (from the prototype)
        brand: {
          DEFAULT: "#155dfc",
          hover: "#2b7fff",
          soft: "#eff6ff",
          tint: "#f8fafd",
        },
        ink: {
          DEFAULT: "#0a0a0a",
          700: "#404040",
          600: "#525252",
          500: "#737373",
          400: "#a1a1a1",
          300: "#d4d4d4",
        },
        line: {
          DEFAULT: "#e5e5e5",
          soft: "#f5f5f5",
        },
        success: {
          DEFAULT: "#00a63e",
          bright: "#00c951",
          soft: "#dcfce7",
          ink: "#166534",
        },
        danger: {
          DEFAULT: "#fb2c36",
          ink: "#b91c1c",
          soft: "#fef2f2",
          line: "#fecaca",
        },
        warn: {
          DEFAULT: "#fd9a00",
          bright: "#f54900",
          soft: "#fff7ed",
          line: "#fed7aa",
          ink: "#b45309",
        },
      },
      fontFamily: {
        sans: ["var(--font-onest)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        pill: "999px",
      },
      maxWidth: {
        app: "430px",
      },
      boxShadow: {
        soft: "0 8px 24px -6px rgba(0,0,0,.08)",
        dock: "0 -6px 20px -12px rgba(0,0,0,.12)",
        fab: "0 8px 20px -6px rgba(21,93,252,.5)",
        sheet: "0 -12px 32px -8px rgba(0,0,0,.16)",
      },
      keyframes: {
        rise: {
          from: { transform: "translateY(24px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        shim: {
          "0%": { backgroundPosition: "-320px 0" },
          "100%": { backgroundPosition: "320px 0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "sheet-up": {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
        spin: {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        rise: "rise .28s ease",
        "fade-in": "fade-in .2s ease",
        "sheet-up": "sheet-up .3s cubic-bezier(.16,1,.3,1)",
        spin: "spin 1s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
