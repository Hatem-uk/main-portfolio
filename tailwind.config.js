/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./resources/**/*.blade.php",
    "./resources/**/*.js",
    "./resources/**/*.jsx",
    "./resources/**/*.ts",
    "./resources/**/*.tsx",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-in-up': 'slide-in-up 0.5s ease-out',
        'slide-in-left': 'slide-in-left 0.5s ease-out',
        'slide-in-right': 'slide-in-right 0.5s ease-out',
        'fade-in-scale': 'fade-in-scale 0.5s ease-out',
        'bounce-slow': 'bounce 2s infinite',
        'status-glow': 'status-glow 2s ease-in-out infinite',
        'true-focus': 'true-focus 2s ease-in-out infinite',
        'scroll': 'scroll 20s linear infinite',
        'blink': 'blink 1s infinite',
        'typewriter-vscode': 'typewriter-vscode 3s steps(40, end) forwards',
        'typewriter-vscode-delayed': 'typewriter-vscode-delayed 3s steps(40, end) forwards',
        'typewriter-vscode-slow': 'typewriter-vscode-slow 4s steps(40, end) forwards',
        'typewriter-vscode-very-slow': 'typewriter-vscode-very-slow 5s steps(40, end) forwards',
        'blink-caret': 'blink-caret 1s step-end infinite',
        'float-gentle': 'float-gentle 4s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'rotate-slow': 'rotate-slow 30s linear infinite',
        'scale-bounce': 'scale-bounce 3s ease-in-out infinite',
        'slide-in-left': 'slide-in-left 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        'slide-in-right': 'slide-in-right 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        'fade-in-scale': 'fade-in-scale 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'breathe': 'breathe 4s ease-in-out infinite',
        'wave': 'wave 5s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(59, 130, 246, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(59, 130, 246, 0.6)' },
        },
        'slide-in-up': {
          '0%': { transform: 'translateY(100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-in-left': {
          '0%': { transform: 'translateX(-100px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'fade-in-scale': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'status-glow': {
          '0%, 100%': { boxShadow: '0 0 5px rgba(34, 197, 94, 0.3)' },
          '50%': { boxShadow: '0 0 15px rgba(34, 197, 94, 0.6)' },
        },
        'true-focus': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        'typewriter-vscode': {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        'typewriter-vscode-delayed': {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        'typewriter-vscode-slow': {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        'typewriter-vscode-very-slow': {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        'blink-caret': {
          '0%, 50%': { borderColor: '#007ACC' },
          '51%, 100%': { borderColor: 'transparent' },
        },
        'float-gentle': {
          '0%, 100%': { transform: 'translateY(0px) translateZ(0)' },
          '50%': { transform: 'translateY(-8px) translateZ(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 15px rgba(59, 130, 246, 0.2)', filter: 'brightness(1)' },
          '50%': { boxShadow: '0 0 25px rgba(59, 130, 246, 0.4)', filter: 'brightness(1.05)' },
        },
        'rotate-slow': {
          'from': { transform: 'rotate(0deg) translateZ(0)' },
          'to': { transform: 'rotate(360deg) translateZ(0)' },
        },
        'scale-bounce': {
          '0%, 100%': { transform: 'scale(1) translateZ(0)' },
          '50%': { transform: 'scale(1.02) translateZ(0)' },
        },
        'slide-in-left': {
          'from': { opacity: '0', transform: 'translateX(-30px) translateZ(0)' },
          'to': { opacity: '1', transform: 'translateX(0) translateZ(0)' },
        },
        'slide-in-right': {
          'from': { opacity: '0', transform: 'translateX(30px) translateZ(0)' },
          'to': { opacity: '1', transform: 'translateX(0) translateZ(0)' },
        },
        'fade-in-scale': {
          'from': { opacity: '0', transform: 'scale(0.95) translateZ(0)' },
          'to': { opacity: '1', transform: 'scale(1) translateZ(0)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0', opacity: '0.3' },
          '50%': { opacity: '0.6' },
          '100%': { backgroundPosition: '200% 0', opacity: '0.3' },
        },
        'breathe': {
          '0%, 100%': { transform: 'scale(1) translateZ(0)', opacity: '0.8' },
          '50%': { transform: 'scale(1.01) translateZ(0)', opacity: '1' },
        },
        'wave': {
          '0%, 100%': { transform: 'translateY(0px) translateZ(0)' },
          '25%': { transform: 'translateY(-5px) translateZ(0)' },
          '75%': { transform: 'translateY(5px) translateZ(0)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 5px rgba(34, 197, 94, 0.3)' },
          '50%': { boxShadow: '0 0 15px rgba(34, 197, 94, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
