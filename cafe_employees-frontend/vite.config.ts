// vite.config.ts or vitest.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    test: {
        globals: true, // Enables global functions like `describe`, `it`, `expect`
        environment: 'jsdom', // This is for React DOM testing
        setupFiles: './test/setup.ts', // Optional: If you need to setup something globally
    }
});