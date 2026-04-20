import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a1a1a', // Soft Black (墨 - Sumi)
          light: '#2d2d2d',
          dark: '#000000',
        },
        secondary: {
          DEFAULT: '#4a4a4a', // Dark Gray (鈍色 - Nibi-iro)
          light: '#6e6e6e',
        },
        accent: {
          DEFAULT: '#C9A265', // Champagne Gold (金茶 - Kincha)
          light: '#E0C088',
        },
        background: {
          main: '#FDFCF8',    // Warm White (和紙 - Washi)
          alt: '#F5F5F0',     // Subtle contrast
        },
        surface: '#FFFFFF',
        text: {
          primary: '#111111',   // Near Black
          secondary: '#555555', // Medium Gray
          muted: '#999999',     // Light Gray
        },
        border: '#E5E5E5',      // Light Border
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
};

export default config;
