/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Brewery color palette - warm, inviting, craft
        'copper': {
          50: '#fdf6f0',
          100: '#f9e8d8',
          200: '#f2ccab',
          300: '#e9a97a',
          400: '#de7f47',
          500: '#d45f28',
          600: '#c54a1f',
          700: '#a3381c',
          800: '#832e1e',
          900: '#6a281b',
        },
        'cream': '#faf7f2',
        'dark': '#1a1612',
      },
      fontFamily: {
        'serif': ['Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
