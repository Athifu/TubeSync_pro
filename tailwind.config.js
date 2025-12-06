/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#1A0B2E', // Deep Purple
                surface: '#2D1B4E', // Dark Violet
                primary: '#8B5FBF', // Medium Violet
                accent: '#FF6EC7', // Hot Pink
                success: '#00F5A0', // Neon Green
                warning: '#FFB800', // Gold
                text: {
                    primary: '#FFFFFF',
                    secondary: '#C3A4E8',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
