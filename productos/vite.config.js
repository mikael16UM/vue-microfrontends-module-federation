import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import { federation } from '@module-federation/vite'

export default defineConfig ({
  plugins: [
    vue(),
    federation({
      name: 'productos',
      filename: 'remoteEntry.js',
      exposes: {
        './ListaProductos': './src/components/ListaProductos.vue',
      },
      shared: { vue : { singleton: true } },
      dts: false,
    }),
  ],
  server: { port : 5001, strictPort: true, origin: 'http://localhost:5001'},
  build: { target: 'esnext'},

})
