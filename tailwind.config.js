/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      // iPad-specific breakpoints
      'ipad': '768px',
      'ipad-pro': '1024px',
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3D3D3D',
          hover: '#2D2D2D',
          light: '#E8E4E0',
        },
        secondary: {
          DEFAULT: '#6B6B6B',
          hover: '#5A5A5A',
        },
        accent: {
          DEFAULT: '#8B2332',
          hover: '#7A1E2B',
          light: '#F2E8EA',
        },
        background: '#F5F0E8',
        card: '#FFFFFF',
        text: {
          primary: '#3D3D3D',
          secondary: '#6B6B6B',
          muted: '#9A9A9A',
          ondark: '#F5F0E8',
        },
        border: '#D8D4D0',
        divider: '#C0B8B0',
        success: '#5A7A5A',
        warning: '#B8945A',
        urgent: {
          DEFAULT: '#8B2332',
          banner: '#6B1A26',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
        'card-hover': '0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)',
        modal: '0 20px 25px rgba(0,0,0,0.15), 0 10px 10px rgba(0,0,0,0.04)',
      },
      // Safe area spacing
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
      },
    },
  },
  plugins: [],
}
