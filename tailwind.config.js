/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'blob': 'blob 12s infinite ease-in-out',
        'gradient-text': 'gradient 6s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1) rotate(0)' },
          '25%': { transform: 'translate(10px, -10px) scale(1.05) rotate(2deg)' },
          '50%': { transform: 'translate(0, 20px) scale(0.95) rotate(-2deg)' },
          '75%': { transform: 'translate(-10px, -10px) scale(1.05) rotate(1deg)' },
        },
        gradient: {
          'to': { backgroundPosition: '200% center' },
        },
      },
      boxShadow: {
        'glow': '0 0 15px rgba(99,102,241,0.5)',
        'glow-lg': '0 0 30px rgba(99,102,241,0.5)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
};