// vite.config.ts or vitest.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    test: {
        globals: true, // Enables global functions like `describe`, `it`, `expect`
        environment: 'jsdom', // This is for React DOM testing
        transformMode: {
            web: [/\.jsx?$/, /\.tsx?$/], // transform JS and TSX files
        },
        coverage: {
            provider: 'c8', // Code coverage with c8 (compatible with Jest)
            reporter: ['text', 'json', 'html'],
        },
    }

});