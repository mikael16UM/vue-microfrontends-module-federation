<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";

const listaCompras = ref([]);

function alAgregar(event) {
  const producto = event.detail;
  const existente = listaCompras.value.find((item) => item.id === producto.id);

  if (existente) {
    existente.cantidad += 1;
  } else {
    listaCompras.value.push({ ...producto, cantidad: 1 });
  }
}

const totalPiezas = computed(() =>
  listaCompras.value.reduce((suma, item) => suma + item.cantidad, 0),
);

const total = computed(() =>
  listaCompras.value.reduce(
    (suma, item) => suma + item.precio * item.cantidad,
    0,
  ),
);

onMounted(() => {
  window.addEventListener("carrito:agregar", alAgregar);
});

onUnmounted(() => {
  window.removeEventListener("carrito:agregar", alAgregar);
});
</script>

<template>
  <div class="mf-carrito">
    <h2>Carrito (Remote)</h2>
    <p>Productos: {{ listaCompras.length }}</p>
    <ul>
      <li v-for="producto in listaCompras" :key="producto.uid">
        {{ producto.nombre }} ({{producto.cantidad}})  - ${{ producto.precio * producto.cantidad}}
      </li>
    </ul>
    <p> Total articulos: {{totalPiezas}} - Subtotal ${{total}}</p>
  </div>
</template>

<style scoped>
.mf-carrito {
  border: 2px dashed tomato;
  padding: 1rem;
}
</style>
