/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#120f1f',
        brand: {
          50: '#f8f2ff',
          100: '#f0e4ff',
          300: '#d2a8ff',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce'
        },
        accent: {
          100: '#ffe7d6',
          300: '#ffb37a',
          500: '#ff7a18',
          600: '#ea580c'
        },
        mist: '#f5f1ff'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 60px rgba(168, 85, 247, 0.25)',
      },
      backgroundImage: {
        aurora: 'radial-gradient(circle at top left, rgba(168,85,247,0.35), transparent 35%), radial-gradient(circle at top right, rgba(255,122,24,0.25), transparent 30%), linear-gradient(180deg, #120f1f 0%, #1b1530 100%)',
      },
    },
  },
  plugins: [],
};
