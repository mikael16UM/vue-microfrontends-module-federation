<script setup>
  import { defineAsyncComponent } from "vue";

  const ListaProductos = defineAsyncComponent(
    () => import('productos/ListaProductos')
  )
</script>

<template>
  <h1> Tienda (host)</h1>
  <ListaProductos />
</template>