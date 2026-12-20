<script setup>
  const productos = [
    { id: 1, nombre: 'teclado', precio: 450},
    { id: 2, nombre: 'mouse', precio: 250},
    { id: 3, nombre: 'monitor', precio: 3200},
  ]

  function agregar(producto) {
    window.dispatchEvent (new CustomEvent('carrito:agregar', { detail: producto}))
    console.log('[productos] enviado:', producto.nombre)
  }
</script>

<template>
  <div class="mf-productos">
    <h3>Productos (remote)</h3>
    <ul>
      <li v-for="p in productos" :key="p.id">
        {{p.nombre}} - ${{p.precio}}
        <button @click="agregar(p)">Agregar</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.mf-productos {border: 2px dashed tomato;padding: 1rem; }
</style>