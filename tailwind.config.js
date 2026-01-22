/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{html,js}"],
    theme: {
    extend: {
        colors: {
        'brand-dark': '#1e3a8a',    // Brand Primary
        'brand-accent': '#3b82f6',  // Brand Accent
        'brand-bg': '#f8fafc',      // Surface Light
        },
    },
    },
    plugins: [],
}