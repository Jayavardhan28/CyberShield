/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: "#0F172A",
          primary: "#38BDF8",
          success: "#22C55E",
          warning: "#F59E0B",
          danger: "#EF4444",
          card: "rgba(15, 23, 42, 0.4)",
          border: "rgba(56, 189, 248, 0.2)",
          accent: "#C084FC",
        }
      },
      boxShadow: {
        'glow-primary': '0 0 15px rgba(56, 189, 248, 0.35)',
        'glow-success': '0 0 15px rgba(34, 197, 94, 0.35)',
        'glow-danger': '0 0 15px rgba(239, 68, 68, 0.35)',
        'glow-warning': '0 0 15px rgba(245, 158, 11, 0.35)',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 3s linear infinite',
        'typing': 'typing 3.5s steps(40, end), blink-caret .75s step-end infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)', opacity: 0 },
          '50%': { opacity: 0.8 },
          '100%': { transform: 'translateY(100%)', opacity: 0 },
        }
      }
    },
  },
  plugins: [],
}
