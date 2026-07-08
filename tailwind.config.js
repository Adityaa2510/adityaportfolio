/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      animation: {
        // Used by CyberCore's rotating rings in App.jsx (not a Tailwind default)
        'spin-slow': 'spin 6s linear infinite',
      },
    },
  },
  plugins: [],
}
