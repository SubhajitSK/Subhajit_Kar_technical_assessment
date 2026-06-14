/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        'vs-bg': '#0f1419',
        'vs-sidebar': '#0a0e13',
        'vs-surface': '#1a1f29',
        'vs-surface-elevated': '#232936',
        'vs-border': '#2e3442',
        'vs-text': '#e8eaf0',
        'vs-text-muted': '#8b92a7',
        'vs-accent': '#6366f1',
        'vs-accent-hover': '#818cf8',
        'vs-success': '#22c55e',
        'vs-warning': '#f59e0b',
        'vs-danger': '#ef4444',
      },
      borderRadius: {
        'vs': '8px',
        'vs-sm': '6px',
      },
      boxShadow: {
        'vs': '0 4px 24px rgba(0, 0, 0, 0.35)',
        'vs-sm': '0 2px 8px rgba(0, 0, 0, 0.25)',
        'vs-lg': '0 8px 32px rgba(0, 0, 0, 0.45)',
      },
      width: {
        'sidebar': '200px',
      },
      animation: {
        'fadeIn': 'fadeIn 0.2s ease-out',
        'slideUp': 'slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
