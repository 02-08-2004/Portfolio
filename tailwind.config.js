export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        cream: '#faf8f5',
        sand: '#f2eee8',
        ink: '#1b1826',
        accent: '#6347d1',
        amberwarm: '#c76b50',
      },
      boxShadow: {
        soft: '0 14px 44px -14px rgba(27, 24, 38, 0.14)',
      },
    },
  },
  plugins: [],
};
