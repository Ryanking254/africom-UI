/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream:    '#F5F0E8',   // IT-Tech beige/cream background
        blue1:    '#1B8FE7',   // IT-Tech primary bright blue
        blue2:    '#0057C8',   // IT-Tech darker blue
        blueDark: '#0B1120',   // IT-Tech dark navy (blog section)
        teal:     '#00C8C8',   // IT-Tech teal accent
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
