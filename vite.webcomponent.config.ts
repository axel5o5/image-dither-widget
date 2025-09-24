import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/webcomponent/pixel-dithering-tool.ts'),
      name: 'PixelDitheringTool',
      fileName: 'pixel-dithering-tool',
      formats: ['es', 'umd']
    },
    rollupOptions: {
      external: [
        'react', 
        'react-dom',
        '@radix-ui/react-dialog',
        'lucide-react'
      ],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        }
      }
    },
    outDir: 'dist-webcomponent',
    emptyOutDir: true
  },
  define: {
    'process.env.NODE_ENV': '"production"'
  }
});
