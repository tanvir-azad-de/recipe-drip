/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brandColor: {
          DEFAULT: '#F26522', // Zesty Orange
          50: '#F26522_0D', // 5% opacity
          100: '#F2652219', // 10% opacity
          200: '#F2652233', // 20% opacity
          300: '#F265224D', // 30% opacity
          400: '#F2652266', // 40% opacity
          500: '#F2652280', // 50% opacity
          600: '#F2652299', // 60% opacity
          700: '#F26522B2', // 70% opacity
          800: '#F26522CC', // 80% opacity
          900: '#F26522E6', // 90% opacity
        },
        primary: {
          DEFAULT: '#1D3542', // Deep Charcoal
          light: '#F7EFE1', // Warm Cream (for backgrounds)
        },
        secondary: '#98B080', // Sage Leaf
        accent: '#98B080', // Sage Leaf
        neutral: '#F7EFE1', // Warm Cream
        google: {
          DEFAULT: '#4285F4',
          900: '#4285F490'
        }
      },
      fontFamily: {
        gentiumPlus: ['var(--font-gentium-plus)', 'cursive'], // Fallback font
        montserrat: ['var(--font-montserrat)', 'sans-serif']
      },
      boxShadow: {
        card: '0 2px 8px rgba(29, 53, 66, 0.1)',
        'card-hover': '0 8px 16px rgba(242, 101, 34, 0.15)',
      }
    }
  },
  plugins: [],
}

