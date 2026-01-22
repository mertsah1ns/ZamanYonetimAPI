import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	plugins: [react(), tailwindcss()],
	build: {
		outDir: 'dist',
		sourcemap: false,
		minify: 'terser',
		terserOptions: {
			compress: {
				drop_console: true,
				drop_debugger: true,
				pure_funcs: ['console.log', 'console.info', 'console.debug'],
			},
		},
		rollupOptions: {
			output: {
				manualChunks: {
					vendor: ['react', 'react-dom', 'react-router-dom'],
					zustand: ['zustand'],
					datefns: ['date-fns'],
				},
				chunkFileNames: 'assets/[name]-[hash].js',
				entryFileNames: 'assets/[name]-[hash].js',
				assetFileNames: 'assets/[name]-[hash].[ext]',
			},
		},
		chunkSizeWarningLimit: 1000,
		target: 'esnext',
		cssCodeSplit: true,
	},
	server: {
		port: 5173,
		strictPort: true,
		host: true,
	},
	preview: {
		port: 4173,
		strictPort: true,
		host: true,
	},
	define: {
		'import.meta.env.PROD': JSON.stringify(process.env.NODE_ENV === 'production'),
		'import.meta.env.DEV': JSON.stringify(process.env.NODE_ENV !== 'production'),
	},
});


