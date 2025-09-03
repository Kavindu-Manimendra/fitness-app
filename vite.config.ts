import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // imports the React plugin for Vite. Allows Vite to understand JSX/TSX files and enables React fast refresh.
import tailwindcss from '@tailwindcss/vite' // imports the Tailwind CSS plugin for Vite. makes Tailwind work smoothly with Vite (automatic scanning of your files, reloading styles instantly, etc.).
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss()], // This tells Vite which plugins to use: react() → Enables React support. tailwindcss() → Enables Tailwind CSS support.
    resolve: {
        alias: [{ find: '@', replacement: path.resolve(__dirname, 'src') }],
    },
});

// This file configures Vite to use React + TailwindCSS, and also makes it easier to import files using @ instead of writing long relative paths.