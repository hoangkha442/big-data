import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { fileURLToPath, URL } from "url";


// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@pigdata', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
      // { find: '@pigdata-assets', replacement: fileURLToPath(new URL('./src/shared/assets', import.meta.url)) },
      // { find: '@pigdata-cmp', replacement: fileURLToPath(new URL('./src/shared/cmp', import.meta.url)) },
      // { find: '@pigdata-stores', replacement: fileURLToPath(new URL('./src/shared/stores', import.meta.url)) },
      // { find: '@pigdata-use', replacement: fileURLToPath(new URL('./src/shared/use', import.meta.url)) },
    ],
  },
})
