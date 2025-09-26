/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 36% 96%)',
        accent: 'hsl(162 70% 45%)',
        primary: 'hsl(204 85% 50%)',
        surface: 'hsl(0 0% 100%)',
        textPrimary: 'hsl(210 10% 12%)',
        textSecondary: 'hsl(210 10% 32%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 10%, 12%, 0.08)',
        'modal': '0 16px 48px hsla(210, 10%, 12%, 0.24)',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      }
    },
  },
  plugins: [],
}