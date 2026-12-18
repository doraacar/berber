/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#121212',
        'ink-soft': '#1C1C1C',
        charcoal: '#2B2B2B',
        stone: {
          bg: '#F5F3EF',
          light: '#F5F3EF',
        },
        brass: '#B89758',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
