/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pm-charcoal': '#1a1a2e',
        'pm-navy': '#16213e',
        'pm-blue': '#0f4c81',
        'pm-amber': '#f39c12',
        'pm-off-white': '#f8f9fa',
      },
      fontFamily: {
        'serif': ['Crimson Text', 'Georgia', 'serif'],
        'sans': ['IBM Plex Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
