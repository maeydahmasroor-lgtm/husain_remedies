import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#90e0ef',
        'secondary': '#0077b6',
        'tertiary': '#03045e',
        'quaternary': '#184363',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        karla: ['Karla', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
