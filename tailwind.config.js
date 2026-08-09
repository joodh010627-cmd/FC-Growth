/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      /* Single typeface across the whole site — Pretendard, nothing else. */
      fontFamily: {
        sans: ['Pretendard Variable', 'Pretendard', '-apple-system', 'system-ui', 'sans-serif'],
      },
      colors: {
        /** Brand green — every dark surface on the site is one of these three. */
        green: {
          DEFAULT: '#006039',
          deep: '#00301C',
          dark: '#004429',
          mid: '#00794A',
          soft: '#12A06A',
          wash: '#EEF3F0',
        },
        /** Muted gold: used only for eyebrows, rules and the AD chip. */
        gold: {
          DEFAULT: '#C6A664',
          soft: '#E4D3AC',
        },
        paper: {
          DEFAULT: '#FAF9F5',
          warm: '#F2F0E9',
        },
        ink: {
          DEFAULT: '#0E1310',
          soft: '#3D4642',
          muted: '#7A837E',
          line: '#DFDCD3',
        },
      },
      /* Extra stops so `/12`-style opacity modifiers resolve on every Tailwind build. */
      opacity: {
        3: '0.03',
        6: '0.06',
        8: '0.08',
        12: '0.12',
        15: '0.15',
        18: '0.18',
        35: '0.35',
        45: '0.45',
        55: '0.55',
        65: '0.65',
        85: '0.85',
      },
      letterSpacing: {
        label: '0.22em',
        wide: '0.08em',
        tightest: '-0.045em',
      },
      fontSize: {
        label: ['11px', { lineHeight: '1.2', letterSpacing: '0.22em', fontWeight: '600' }],
      },
      maxWidth: {
        shell: '1320px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-18px,0)' },
        },
        'draw-line': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        'sheet-in': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        'sheet-in': 'sheet-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
