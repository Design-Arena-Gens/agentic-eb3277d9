import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ice: {
          light: '#E6F4FF',
          medium: '#B3DCFF',
          dark: '#4DA6FF',
        },
      },
      animation: {
        'crack': 'crack 3s ease-in-out forwards',
        'melt': 'melt 4s ease-in-out 3s forwards',
        'glow': 'glow 2s ease-in-out infinite',
        'pan': 'pan 12s linear forwards',
        'ripple': 'ripple 1.5s ease-out forwards',
      },
      keyframes: {
        crack: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        melt: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0.3', transform: 'scale(1.05)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        pan: {
          '0%': { transform: 'translateX(0px)' },
          '100%': { transform: 'translateX(-50px)' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
