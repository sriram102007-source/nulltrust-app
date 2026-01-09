import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Maroon primary color palette
        maroon: {
          50: '#f5f1f0',
          100: '#e8dfe0',
          200: '#d4bfc1',
          300: '#b89fa2',
          400: '#a17f83',
          500: '#8b5a5f', // Primary maroon
          600: '#7a4a4f',
          700: '#69393f',
          800: '#572930',
          900: '#452020',
          950: '#2d1418',
        },
        // Neutral colors
        stone: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716b',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
        },
        // Gold accent
        gold: {
          50: '#faf8f3',
          100: '#f5f1e8',
          200: '#ebe3d5',
          300: '#ddd0ba',
          400: '#d4be9f',
          500: '#c9ad84', // Muted gold
          600: '#b8956a',
          700: '#9b7e54',
          800: '#7e6647',
          900: '#68543a',
        },
      },
      fontFamily: {
        sans: ['system-ui', 'sans-serif'],
      },
      spacing: {
        safe: 'max(1rem, env(safe-area-inset-left))',
      },
    },
  },
  plugins: [],
};

export default config;
