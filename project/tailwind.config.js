/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4f8', 100: '#d9e2ec', 200: '#bcccdc', 300: '#9fb3c8',
          400: '#829ab1', 500: '#627d98', 600: '#486581', 700: '#334e68',
          800: '#243b53', 900: '#102a43', 950: '#0a1929',
        },
        secondary: {
          50: '#effcf6', 100: '#c6f7e2', 200: '#8eedc7', 300: '#65d6ad',
          400: '#3ebd93', 500: '#27ab83', 600: '#199473', 700: '#147d64',
          800: '#0c6b58', 900: '#014d40', 950: '#003629',
        },
        accent: {
          50: '#fff8e1', 100: '#ffecb3', 200: '#ffe082', 300: '#ffd54f',
          400: '#ffca28', 500: '#ffc107', 600: '#ffb300', 700: '#ffa000',
          800: '#ff8f00', 900: '#ff6f00', 950: '#e65100',
        },
        success: {
          50: '#e8f5e9', 100: '#c8e6c9', 200: '#a5d6a7', 300: '#81c784',
          400: '#66bb6a', 500: '#4caf50', 600: '#43a047', 700: '#388e3c',
          800: '#2e7d32', 900: '#1b5e20', 950: '#0d3310',
        },
        warning: {
          50: '#fff3e0', 100: '#ffe0b2', 200: '#ffcc80', 300: '#ffb74d',
          400: '#ffa726', 500: '#ff9800', 600: '#fb8c00', 700: '#f57c00',
          800: '#ef6c00', 900: '#e65100', 950: '#bf360c',
        },
        error: {
          50: '#ffebee', 100: '#ffcdd2', 200: '#ef9a9a', 300: '#e57373',
          400: '#ef5350', 500: '#f44336', 600: '#e53935', 700: '#d32f2f',
          800: '#c62828', 900: '#b71c1c', 950: '#7f0000',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      spacing: { '18': '4.5rem', '22': '5.5rem', '30': '7.5rem' },
      borderRadius: { '4xl': '2rem' },
      keyframes: {
        'fade-in': { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'slide-in-right': { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        shimmer: 'shimmer 2s infinite linear',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
        lift: '0 4px 14px 0 rgba(0, 0, 0, 0.1)',
        elevated: '0 20px 60px -15px rgba(0, 0, 0, 0.2)',
      },
      backdropBlur: { xs: '2px' },
    },
  },
  plugins: [],
};
