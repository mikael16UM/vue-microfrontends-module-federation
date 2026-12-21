<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from "vue";

const props = defineProps({
  titulo: { type: String, default: 'Carrito' },
  moneda: { type: String, default: 'MXN' }
})
const emit = defineEmits(['vaciado'])

const listaGuardada = localStorage.getItem('carrito:lista')
const listaCompras = ref(listaGuardada ? JSON.parse(listaGuardada) : [])

watch(listaCompras, (nuevaCompra) => {
  localStorage.setItem('carrito:lista', JSON.stringify(nuevaCompra))
}, { deep: true })

function vaciar() {
  const piezas = totalPiezas.value
  listaCompras.value = []
  emit('vaciado', piezas)
}

function alAgregar(event) {
  const producto = event.detail;
  const existente = listaCompras.value.find((item) => item.id === producto.id);

  if (existente) {
    existente.cantidad += 1;
  } else {
    listaCompras.value.push({ ...producto, cantidad: 1 });
  }
}

function incrementar(producto) {
  producto.cantidad += 1
}

function decrementar(producto) {
  producto.cantidad -= 1

  if (producto.cantidad < 1) {
    listaCompras.value = listaCompras.value.filter(item => item.id !== producto.id)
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
    <h2>{{ titulo }}</h2>
    <p>Productos: {{ listaCompras.length }}</p>
    <ul>
      <li v-for="producto in listaCompras" :key="producto.id">
        {{ producto.nombre }} ({{ producto.cantidad }}) - ${{ producto.precio * producto.cantidad }} <button
          @click="incrementar(producto)">+</button> * <button @click="decrementar(producto)">-</button>
      </li>
    </ul>
    <p> Total articulos: {{ totalPiezas }} - Total ${{ total }} {{ moneda }}</p>
    <button @click="vaciar">Vaciar carrito de compras</button>
  </div>
</template>

<style scoped>
.mf-carrito {
  border: 2px dashed tomato;
  padding: 1rem;
}
</style>
