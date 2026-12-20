<script setup>
  import { defineAsyncComponent } from "vue";

  const ListaProductos = defineAsyncComponent(
    () => import('productos/ListaProductos')
  )

  const CarritoCompras = defineAsyncComponent(
    ()=> import('carrito/CarritoCompras')
  )
</script>

<template>
  <h1> Tienda (host)</h1>
  <ListaProductos />

  <h1> Carrito </h1>
  <CarritoCompras />
</template>