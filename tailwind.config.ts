import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/content/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        finance: '#0B1C2C',
        financeDeep: '#071A2C',
        techBlue: '#4B5DFF',
        techPurple: '#8C54FF',
        iceSilver: '#D6E2F0',
        cardBlue: '#0D2337',
        borderBlue: '#3A6EA5'
      },
      boxShadow: {
        glow: '0 0 10px rgba(140,84,255,0.6)',
        soft: '0 0 20px rgba(75,93,255,0.3)'
      },
      backgroundImage: {
        gradientRadial: 'radial-gradient(var(--tw-gradient-stops))',
        gradientConic: 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
      }
    }
  },
  plugins: []
}

export default config