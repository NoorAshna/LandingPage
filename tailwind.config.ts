import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    primary: "#4CAF4F", // Green from the image
                    secondary: "#263238", // Dark text
                    info: "#2194f3",
                },
                neutral: {
                    d_grey: "#4D4D4D",
                    grey: "#717171",
                    l_grey: "#89939E",
                    silver: "#F5F7FA",
                    black: "#263238",
                }
            },
        },
    },
    plugins: [],
};
export default config;
