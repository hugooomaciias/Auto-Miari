/** @type {import('tailwindcss').Config} */

export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#fff1f2',
          50: '#ffe4e6',
          100: '#fecdd3',
          200: '#fda4af',
          300: '#fb7185',
          400: '#f43f5e',
          500: '#e11d48',
          600: '#be123c',
          700: '#9f1239',
          800: '#881337',
          900: '#4c0519',
        },
        secondary: {
          DEFAULT: '#0a0f1a',
          50: '#eef1f6',
          100: '#d5dbe8',
          200: '#a9b7d1',
          300: '#7d93ba',
          400: '#516fa3',
          500: '#334f7e',
          600: '#263d62',
          700: '#1a2b46',
          800: '#0f1a2b',
          900: '#0a0f1a',
        },
        tertiary: {
          DEFAULT: "#FBF7EB",
          50: "#F5ECCC",
          100: "#ECD79C",
          200: "#E1BA63",
          300: "#D9A441",
          400: "#C88A2A",
          500: "#AC6B22",
          600: "#8A4E1E",
          700: "#734020",
          800: "#633620",
          900: "#391B0F",
        },
        quaternary: {
          DEFAULT: "#F6F6F6",
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        }
      }
    },
  },
  plugins: [],
}
