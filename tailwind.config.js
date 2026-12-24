/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F6F1EB",
        surface: "#FAF7F2",
        elevated: "#FFFFFF",
        ink: "#08172E",
        muted: "#4B5563",
        sage: {
          DEFAULT: "#55665B",
          dark: "#46554B",
          light: "#E7ECE8",
        },
        sand: {
          DEFAULT: "#EAE4DC",
          border: "#DED7CC",
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: "0 4px 24px -6px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04)",
        window: "0 24px 50px -12px rgba(15, 23, 42, 0.16), 0 4px 16px rgba(15, 23, 42, 0.06)",
      },
    },
  },
  plugins: [],
}
