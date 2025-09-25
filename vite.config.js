import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        tailwindcss(),
        laravel({
            input: ["resources/css/app.css", "resources/js/app.js"],
            refresh: true,
        }),
    ],
});

// /** @type {import('tailwindcss').Config} */
// module.exports = {
//     content: [
//         "./resources/**/*.blade.php",
//         "./resources/**/*.js",
//         "./resources/**/*.vue",
//     ],
//     theme: {
//         extend: {
//             colors: {
//                 indigo: {
//                     50: "#eef2ff",
//                     100: "#e0e7ff",
//                     500: "#6366f1",
//                     600: "#4f46e5",
//                     700: "#4338ca",
//                     800: "#3730a3",
//                     900: "#312e81",
//                 },
//             },
//         },
//     },
//     plugins: [],
// };
