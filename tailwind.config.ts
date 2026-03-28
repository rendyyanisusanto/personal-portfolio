import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0984e3',
          50: '#f0f8ff',
          100: '#e0f0fe',
          200: '#bae2fd',
          300: '#7ccbfd',
          400: '#36b1fa',
          500: '#0ca1eb',
          600: '#0984e3',
          700: '#026bc2',
          800: '#065b9f',
          900: '#0b4d83',
          950: '#073055',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography')
  ]
}
