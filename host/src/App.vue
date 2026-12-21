<script setup>
import { ref, defineAsyncComponent } from "vue";
import NoDisponible from "./components/NoDisponible.vue";

const ListaProductos = defineAsyncComponent({
  loader: () => import('productos/ListaProductos'),
  errorComponent: NoDisponible,
  timeout: 3000,
})

const CarritoCompras = defineAsyncComponent({
  loader: () => import('carrito/CarritoCompras'),
  errorComponent: NoDisponible,
  timeout: 3000,
})


const mensaje = ref('')
function alVaciar(piezas) {
  mensaje.value = `Se vació el carrito (${piezas} piezas)`
}
</script>

<template>
  <h1> Tienda (host)</h1>
  <ListaProductos />

  <h1> Carrito </h1>
  <CarritoCompras titulo="Mi carrito de compras" moneda="USD" @vaciado="alVaciar" />
  <p v-if="mensaje">{{ mensaje }}</p>
</template>