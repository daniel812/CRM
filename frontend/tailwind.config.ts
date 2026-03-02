import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./pages/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          700: '#0F172A',
          500: '#1D4ED8'
        }
      }
    }
  },
  plugins: []
};

export default config;
