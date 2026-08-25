/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1890ff',
        secondary: '#52c41a',
        warning: '#faad14',
        danger: '#ff4d4f',
        dark: '#1f2937',
        'dark-800': '#111827',
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  }
}