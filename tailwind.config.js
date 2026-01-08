/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#00D656",
        "primary-dark": "#00AB45",
        "accent-red": "#FF3B30",
        "accent-yellow": "#FFCC00",
        "background-light": "#F2F2F7",
        "background-dark": "#000000",
        "surface-light": "#FFFFFF",
        "surface-dark": "#1C1C1E",
        "surface-dark-2": "#2C2C2E",
        "card-light": "#FFFFFF",
        "card-dark": "#121212",
        "surface-light-alt": "#E5E7EB",
        "surface-dark-alt": "#1E1E1E",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Inter", "sans-serif"],
        jakarta: ["Plus Jakarta Sans", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 15px rgba(0, 214, 86, 0.3)',
      }
    },
  },
  plugins: [],
}
