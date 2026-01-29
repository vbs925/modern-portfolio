/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    primary: '#0a192f',
                    secondary: '#112240',
                    tertiary: '#233554',
                },
                text: {
                    primary: '#ccd6f6',
                    secondary: '#8892b0',
                    accent: '#64ffda',
                },
            },
            fontFamily: {
                mono: ['"Fira Code"', 'monospace'],
                sans: ['"Inter"', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
