/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dojo-dark': '#0B0F1A',
        'dojo-purple': '#7C3AED',
        'dojo-cyan': '#06B6D4',
        'dojo-pink': '#EC4899',
        'dojo-text': '#E5E7EB',
      },
      fontFamily: {
        'display': ['Space Grotesk', 'Orbitron', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-purple': '0 0 20px rgba(124, 58, 237, 0.6)',
        'glow-cyan': '0 0 20px rgba(6, 182, 212, 0.6)',
        'glow-pink': '0 0 20px rgba(236, 72, 153, 0.6)',
      },
      borderColor: {
        'glow-purple': 'rgba(124, 58, 237, 0.5)',
        'glow-cyan': 'rgba(6, 182, 212, 0.5)',
      },
    },
  },
  plugins: [],
};
