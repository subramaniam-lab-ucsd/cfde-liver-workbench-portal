/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    600: '#20558a',
                    700: '#003366',
                    800: '#003366',
                },
                teal: {
                    600: '#007c91',
                    700: '#006b7e',
                },
                navy: {
                    900: '#003366',
                    800: '#0a1f3d',
                },
                gold: {
                    400: '#d4a574',
                    50: '#faf8f3',
                    600: '#d4a574',
                }
            },
        },
    },
    plugins: [],
}
