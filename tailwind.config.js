/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f6f1e7',
        paperSoft: '#f9f5ee',
      },
    },
  },
  plugins: [],
};
