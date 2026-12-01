import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Cyan + red/white/blue USA theme for Helix IPTV USA, orange #ffa51f accents.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#fff7ed',
        brand: { DEFAULT: '#ffa51f', light: '#ffc93c', dark: '#e07b00' },
        gold: { DEFAULT: '#ffa51f', light: '#ffc93c', pale: '#ffe1a1', dark: '#e07b00' },
        helix: { DEFAULT: '#0891b2', light: '#22d3ee', dark: '#155e75' },
        usaBlue: { DEFAULT: '#1d4ed8', dark: '#1e3a8a' },
        usaRed: { DEFAULT: '#b91c1c', light: '#f87171' },
      },
      fontFamily: {
        display: ['Archivo', 'Inter', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
