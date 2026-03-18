import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#25D366',
          50: '#E8FBF0',
          100: '#D1F7E1',
          200: '#A3EFC3',
          300: '#75E7A5',
          400: '#47DF87',
          500: '#25D366',
          600: '#1DAF54',
          700: '#168B42',
          800: '#0E6730',
          900: '#07431E',
        },
        secondary: {
          DEFAULT: '#075E54',
          50: '#E6F3F2',
          100: '#CCE7E4',
          200: '#99CFC9',
          300: '#66B7AE',
          400: '#339F93',
          500: '#075E54',
          600: '#064E46',
          700: '#043E38',
          800: '#032E2A',
          900: '#011F1C',
        },
        whatsapp: {
          green: '#25D366',
          teal: '#128C7E',
          dark: '#075E54',
          light: '#DCF8C6',
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #075E54 0%, #128C7E 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
