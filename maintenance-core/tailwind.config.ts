import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      colors: {
        cyan: {
          DEFAULT: '#00e5cc',
          dim: '#00b8a4',
        },
        bg: {
          DEFAULT: '#07090d',
          2: '#0c1018',
          3: '#111620',
        },
      },
    },
  },
  plugins: [],
}
export default config
