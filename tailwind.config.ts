import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#EAB308',
        secondary: '#A855F7',
        accent: '#22D3EE',
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(1000px 500px at 80% -10%, rgba(168,85,247,0.25), transparent), radial-gradient(700px 400px at 10% 10%, rgba(234,179,8,0.2), transparent)',
      },
      boxShadow: {
        glow: '0 0 0 3px rgba(234,179,8,0.25), 0 10px 40px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
};

export default config;


