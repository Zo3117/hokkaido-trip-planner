export default {
  content: ['./index.html', './src/**/*.{js,ts}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2D6E7E',
          dark: '#1D4B57',
        },
        accent: '#8B6BA8',
        warm: '#E8A33D',
        ink: '#1B2A32',
        muted: '#66787F',
        line: '#E1E6E2',
        screenbg: '#F5F7F4',
      },
      fontFamily: {
        serif: ['"Shippori Mincho"', 'serif'],
        sans: ['"Zen Kaku Gothic New"', 'sans-serif'],
      },
      borderRadius: {
        lg2: '26px',
        md2: '16px',
      },
    },
  },
  plugins: [],
};
