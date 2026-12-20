import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: "carrito",
      filename: "remoteEntry.js",
      exposes: {
        "./CarritoCompras": "./src/components/CarritoCompras.vue",
      },
      shared: { vue: { singleton: true } },
      dts: false,
    }),
  ],
  server: { port: 5002, strictPort: true, origin: "http://localhost:5002" },
  build: { target: "esnext" },
});
