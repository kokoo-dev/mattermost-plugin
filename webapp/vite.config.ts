import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js'

export default defineConfig({
  plugins: [
    react(),
    cssInjectedByJsPlugin()
  ],
  build: {
    lib: {
      entry: 'src/index.tsx',
      name: 'plugins',
      formats: ['iife'],
      fileName: () => 'main.js'
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        }
      }
    },
    target: 'es2020',
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  }
})