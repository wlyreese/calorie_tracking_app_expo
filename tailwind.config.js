/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        'custom-200': '#C9C9C9',
      },
      fontFamily: {
        'lato-regular': ['LatoRegular'],
        'lato-bold': ['LatoBold'],
        'arvo-regular': ['ArvoRegular'],
        'arvo-bold': ['ArvoBold'],
      }
    },
  },
  plugins: [],
}