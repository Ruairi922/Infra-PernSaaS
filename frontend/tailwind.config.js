export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      borderRadius: { xl: '14px', '2xl': '20px' },
      boxShadow: {
        soft: '0 2px 10px rgba(0,0,0,0.06)',
        card: '0 8px 30px rgba(0,0,0,0.06)',
      },
      colors: {
        ink: '#0f172a',        // slate-900-ish
        soft: '#64748b',       // slate-500-ish
        brand: '#6366f1',      // indigo-500
        brand2: '#8b5cf6',     // violet-500
      },
    },
  },
  plugins: [],
};
