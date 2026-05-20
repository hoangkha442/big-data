/** @type {import('tailwindcss').Config} */


export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  prefix: "",
  theme: {
    extend: {
      backgroundColor: {
        'light-color': "#004950",
        'light-hover': "#015b63",
        'light-green': "#08a898",
        'dark-color': "#333039",
        'dark-hover': "#333039",
        'content-light': '#B8E1DE',
        'content-dark': '#003A40',
        'tag-light': '#F4F4F5'
      },
      textColor: {
        'light-color': "#001D21",
        'dark-color': '#EEF8F7',
        'light-tag': '#0C3472'
      },
      fontFamily: {
        'bai-jamjuree': ['"Bai Jamjuree"', 'sans-serif'],
        'inter': ['"Inter"', 'sans-serif']
      },
    },
  },
  plugins: [],
}