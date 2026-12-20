import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: "host",
      remotes: {
        productos: {
          type: "module",
          name: "productos",
          entry: "http://localhost:5001/remoteEntry.js",
        },
        carrito: {
          type: "module",
          name: "carrito",
          entry: "http://localhost:5002/remoteEntry.js",
        },
      },
      shared: { vue: { singleton: true } },
      dts: false,
    }),
  ],
  server: { port: 5173, strictPort: true },
  build: { target: "esnext" },
});
