/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                sorbet: {
                    50: '#fffcf9',  // Very light background
                    100: '#fff5f0', // Light peach background
                    200: '#ffe0d1',
                    300: '#ffc2a3',
                    400: '#f79a6b', // Accent Peach
                    500: '#ff8c52', // Primary Orange
                    600: '#f06a26',
                    700: '#c74f14',
                    800: '#9e3d12',
                    900: '#7f3614',
                },
                lemon: {
                    400: '#fac815', // Secondary Yellow
                    500: '#eab308',
                },
                mint: {
                    400: '#4ade80', // Success/Mint
                    500: '#22c55e',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
