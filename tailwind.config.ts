import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dae3f1',
          200: '#b1c1df',
          300: '#7e95c5',
          400: '#4d6aa6',
          500: '#2f4a85',
          600: '#1f3567',
          700: '#16264c',
          800: '#0e1a36',
          900: '#081024',
          950: '#040816',
        },
        gold: {
          50: '#fdf9ec',
          100: '#faf0c9',
          200: '#f5df8f',
          300: '#eec754',
          400: '#e6b133',
          500: '#d4a017',
          600: '#b27d10',
          700: '#8e5b10',
          800: '#754815',
          900: '#623c17',
          950: '#391f08',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(135deg, rgba(14, 26, 54, 0.92) 0%, rgba(8, 16, 36, 0.85) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
