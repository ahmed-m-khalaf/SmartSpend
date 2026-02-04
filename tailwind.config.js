/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Custom Color Palette
                brand: {
                    dark: '#00271F',      // Darkest - Background
                    primary: '#0C4A41',   // Primary dark teal
                    accent: '#1CA697',    // Main accent
                    light: '#0DDCCB',     // Bright teal/cyan
                    sage: '#889F7C',      // Muted sage green
                    muted: '#6D7F7F',     // Gray-teal
                },
                // Semantic aliases
                primary: '#1CA697',
                secondary: '#0C4A41',
                success: '#0DDCCB',
                danger: '#EF4444',
            },
            animation: {
                'in': 'fadeIn 0.2s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
            },
        },
    },
    plugins: [],
}
