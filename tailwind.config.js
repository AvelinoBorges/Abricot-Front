/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors from Figma design system
        brand: {
          'dark-orange': '#D3590B',
          'main-orange': '#FF8B42', 
          'light-orange': '#FFE8D9',
        },
        // Neutral scale from Figma
        neutral: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          400: '#9CA3AF',
          600: '#6B7280',
          800: '#1F1F1F',
          950: '#0F0F0F',
          white: '#FFFFFF',
        },
        // System colors for status indicators
        system: {
          'error-red': '#EF4444',
          'error-red-light': '#FFE0E0',
          'warning-orange': '#E08D00',
          'warning-orange-light': '#FFF0D7',
          'success-green': '#27AE60',
          'success-green-light': '#F1FFF7',
          'info-blue': '#3B82F6',
          'info-blue-light': '#E0ECFF',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['var(--font-manrope)', 'Manrope', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Typography scale matching Figma design system
        '2xs': ['10px', { lineHeight: '1.21', letterSpacing: '0.02em' }],
        'xs': ['12px', { lineHeight: '1.21' }],
        's': ['14px', { lineHeight: '1.21' }],
        'm': ['16px', { lineHeight: '1.21' }],
        'l': ['18px', { lineHeight: '1.21' }],
        'h5': ['18px', { lineHeight: '1.366', fontWeight: '600' }],
        'h4': ['24px', { lineHeight: '1.366', fontWeight: '600' }],
        'h1': ['40px', { lineHeight: '1.366', fontWeight: '700' }],
        // Caption with special formatting
        'caption-l': ['14px', { 
          lineHeight: '1.21', 
          letterSpacing: '0.02em',
          textTransform: 'uppercase',
          fontWeight: '400'
        }],
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px', 
        'md': '10px',
        'lg': '40px',
        'xl': '50px',
      },
      boxShadow: {
        'menu': '0px 4px 12px 1px rgba(0, 0, 0, 0.02)',
        'button': '0px 4px 12px 1px rgba(0, 0, 0, 0.02)',
        'card': '0px 1px 3px 0px rgba(0, 0, 0, 0.1), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)',
      },
      spacing: {
        '13': '3.25rem',
        '15': '3.75rem', 
        '18': '4.5rem',
        '21': '5.25rem',
        '27': '6.75rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      // Custom utilities for focus states
      ringColor: {
        'brand': '#FF8B42',
      },
      ringOpacity: {
        '30': '0.3',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms')({
      strategy: 'class', // Only add form styles when using the 'form-' prefix
    }),
    require('@tailwindcss/typography'),
  ],
}