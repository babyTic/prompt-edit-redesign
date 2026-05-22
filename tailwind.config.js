/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cabinet Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Satoshi', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Warm cream palette — use as: bg-ink, text-ink, border-ink, bg-ink/10
        ink:  '#1a1208',
        'ink-60': '#6b5e4e',
        'ink-30': '#a89884',
        cream: {
          50:  '#fdfcfa',
          100: '#f7f3ee',
          200: '#ede8e3',
          300: '#e0d8cf',
        },
      },
      animation: {
        'word-in': 'wordIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float':   'float 3.5s ease-in-out infinite',
        'shimmer': 'shimmer 2.8s ease-in-out infinite',
        'wave':    'wave 1.4s ease-in-out infinite',
      },
      keyframes: {
        wordIn:  { from:{ opacity:'0', filter:'blur(20px)', transform:'translateY(28px)' }, to:{ opacity:'1', filter:'blur(0)', transform:'translateY(0)' } },
        float:   { '0%,100%':{ transform:'translateY(0)' }, '50%':{ transform:'translateY(-8px)' } },
        shimmer: { '0%':{ left:'-120%' }, '100%':{ left:'160%' } },
        wave:    { '0%,100%':{ transform:'scaleY(0.4)' }, '50%':{ transform:'scaleY(1)' } },
      },
    },
  },
  plugins: [],
}