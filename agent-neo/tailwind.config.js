/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0b",
        foreground: "#f8fafc",
        card: "#111113",
        "card-foreground": "#f8fafc",
        primary: "#3b82f6",
        "primary-foreground": "#ffffff",
        secondary: "#1e293b",
        "secondary-foreground": "#f8fafc",
        border: "#1e293b",
      }
    },
  },
  plugins: [],
}
