/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6', // A shade of blue
        secondary: '#6B7280', // Gray
        accent: '#10B981', // Green
        dark: '#1F2937', // Dark gray
        light: '#F9FAFB', // Off-white
        'celana-dark': '#2C3E50', // Dark blue-gray for professional feel
        'celana-light': '#ECF0F1', // Light gray
        'celana-accent': '#27AE60', // A nice green accent
        'celana-text': '#34495E', // Darker text
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Or any other modern sans-serif font
        serif: ['Merriweather', 'serif'],
      },
    },
  },
  plugins: [],
}