import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#5C6CFF',
          accent: '#FF7B9C',
          muted: '#E7EBFF'
        }
      },
      fontFamily: {
        display: ['"Poppins"', 'var(--font-sans)'],
        body: ['"Inter"', 'var(--font-sans)']
      },
      boxShadow: {
        glow: '0 40px 80px -40px rgba(92, 108, 255, 0.5)'
      }
    }
  },
  plugins: []
};

export default config;
