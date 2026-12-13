/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        title: ['Roboto', 'sans-serif'],
        subtitle: ['Nunito', 'sans-serif'],
        heading: ['Roboto', 'sans-serif'],
        subheading: ['Nunito', 'sans-serif'],
        sectionheader: ['Corporative', 'Corporative Sans', 'Montserrat', 'Roboto', 'sans-serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        quote: ['Lora', 'Georgia', 'serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        caption: ['Montserrat', 'sans-serif'],
      },
      colors: {
        brand: {
          purple: '#9d00ff',
          white: '#ffffff',
          'dark-purple': '#341539',
          'light-purple': '#dab1da',
          'royal-purple': '#6c3baa',
        },
        purple: {
          50: '#f9f2f9',
          100: '#f0dff0',
          200: '#dab1da',
          300: '#e9cdfa',
          400: '#d89eff',
          500: '#9d00ff',
          600: '#821cd4',
          700: '#6c3baa',
          800: '#4f2568',
          900: '#341539',
          950: '#1e0a22',
        },
      },
      keyframes: {
        // Slow cylinder spin
        'cylinder-spin-slow': {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        },
        // Slide in from right
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        // Slide in from left
        'slide-in-left': {
          '0%': { transform: 'translateX(-100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        // Slow spin for hero elements
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'cylinder-spin-slow': 'cylinder-spin-slow 15s linear infinite',
        'slide-in-right': 'slide-in-right 0.6s ease-in-out',
        'slide-in-left': 'slide-in-left 0.6s ease-in-out',
        'spin-slow': 'spin-slow 20s linear infinite',
      },
    },
  },
  plugins: [],
};
