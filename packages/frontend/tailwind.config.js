/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        GreatifyGreen: {
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
        },
        GreatifyNeutral: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          900: '#111827',
        },
      },
    },
  },
  plugins: [],
}