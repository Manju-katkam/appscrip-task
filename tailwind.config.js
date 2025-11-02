/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        text: {
          primary: '#252020',
          secondary: '#888792',
          tertiary: '#BFC8CD',
        },
        primary: {
          DEFAULT: '#EB4C6B',
        },
        misc: {
          white: '#FFFFFF',
          black: '#000000',
          text: '#252020',
        },
        stroke: {
          DEFAULT: '#E5E5E5',
        },
      },
      fontFamily: {
        sans: ['Simplon Norm', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '60': ['60px', { lineHeight: '1.2em', letterSpacing: '1.67%' }],
      },
    },
  },
  plugins: [],
}

