/** @type {import('tailwindcss').Config} */

export default {

  content: [

    "./index.html",

    "./src/**/*.{js,ts,jsx,tsx}",

  ],

  darkMode: 'class',        // ← This is very important

  theme: {

    extend: {},

  },

  plugins: [],

}