/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base: {
          950: '#05070D',   // app background
          900: '#0A0E17',   // sidebar / nav
          800: '#111624',   // card surface
          700: '#1A2032',   // card surface hover / border
          600: '#2A3348',   // dividers
        },
        cyan: {
          DEFAULT: '#00E5FF', // primary brand / AI accent
          dim: '#0891A8',
          glow: 'rgba(0,229,255,0.35)',
        },
        amber: {
          DEFAULT: '#FFB020', // medium risk
        },
        danger: {
          DEFAULT: '#FF3B5C', // high risk / critical alerts
        },
        success: {
          DEFAULT: '#00D68F', // safe / compliant
        },
        ink: {
          high: '#F5F7FA',
          mid: '#9AA5B8',
          low: '#5C6780',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'cyan-glow': '0 0 30px -5px rgba(0, 229, 255, 0.3)',
        'amber-glow': '0 0 30px -5px rgba(255, 176, 32, 0.3)',
        'danger-glow': '0 0 30px -5px rgba(255, 59, 92, 0.3)',
        'success-glow': '0 0 30px -5px rgba(0, 214, 143, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'scanline': 'scanline 2.5s linear infinite',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee': 'marquee 30s linear infinite',
        'drift': 'drift 20s ease-in-out infinite alternate',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 1, boxShadow: '0 0 20px rgba(255, 59, 92, 0.6)' },
          '50%': { opacity: 0.5, boxShadow: '0 0 5px rgba(255, 59, 92, 0.2)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        drift: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '50%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '100%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
};
