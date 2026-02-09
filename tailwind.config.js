/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#1E40AF',
        secondary: '#10B981',
        background: {
          DEFAULT: '#F8FAFC',
          dark: '#0F172A',
        },
        text: {
          DEFAULT: '#1E293B',
          dark: '#64748B',
        },
      },
    },
  },
  plugins: [],
};
