import { defineConfig } from 'vite'
import vuePlugin from '@vitejs/plugin-vue2'
import path from 'path'

export default defineConfig({
  plugins: [vuePlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'vue$': 'vue/dist/vue.runtime.esm.js'
    },
    extensions: ['.js', '.ts', '.vue', '.json']
  },
  server: {
    port: 3000,
    host: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
