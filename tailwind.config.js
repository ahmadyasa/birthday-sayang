/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        // Refined Romantic Rose-Blush & Deep Maroon Accent Palette
        champagne: {
          50: '#FDF8F9',
          100: '#F9EAEE',
          200: '#F0CED7',
          300: '#E2A6B6',
          400: '#C46880',
          500: '#9A2846',
          600: '#781730',
          700: '#560D21',
        },
        maroon: {
          300: '#D98A9E',
          400: '#B84A66',
          500: '#8C1D3B',
          600: '#6E142C',
          700: '#520D20',
          800: '#380815',
          900: '#22050D',
        },
        // Deep Midnight Burgundy-Velvet Backgrounds
        velvet: {
          800: '#210910',
          900: '#14050A',
          950: '#0B0205',
        }
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
