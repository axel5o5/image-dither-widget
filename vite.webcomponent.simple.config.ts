import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/webcomponent/simple-webcomponent.ts'),
      name: 'PixelDitheringTool',
      fileName: 'pixel-dithering-tool',
      formats: ['es', 'umd']
    },
    rollupOptions: {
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
