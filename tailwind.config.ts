import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A2540',
        secondary: '#FFFFFF',
        accent: '#E8B923',
        background: '#F4F7FA',
      },
      fontFamily: {
        inter: ['var(--font-inter)'],
        playfair: ['var(--font-playfair)'],
        montserrat: ['var(--font-montserrat)'],
        lato: ['var(--font-lato)'],
      },
    },
  },
  plugins: [],
}
export default config
