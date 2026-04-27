/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      colors: {
        bg: '#050A0F',
        surface: '#0D1621',
        card: '#111B27',
        border: '#1A2A3A',
        accent: '#00C8FF',
        accent2: '#0066FF',
        accent3: '#00FF9C',
        muted: '#4A6A8A',
        text: '#C8D8E8',
        heading: '#E8F4FF',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.6s ease forwards',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        glow: {
          from: { textShadow: '0 0 10px #00C8FF, 0 0 20px #00C8FF' },
          to: { textShadow: '0 0 20px #00C8FF, 0 0 40px #0066FF, 0 0 60px #0066FF' },
        },
      },
    },
  },
  plugins: [],
};
