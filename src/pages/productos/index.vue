<template>
  <div class="max-w-6xl mx-auto p-6">
    <h1 class="text-2xl font-bold mb-6">Productos</h1>

    <!-- Botón para crear producto -->
    <div class="mb-6 text-center">
      <RouterLink
        to="/productos/nuevo"
        class="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-all"
      >
        ➕ Crear Producto
      </RouterLink>
    </div>

    <!-- Tabla de productos -->
    <div v-if="productos.length === 0" class="text-center text-gray-500">
      No hay productos registrados aún.
    </div>

    <table v-else class="w-full border-collapse border border-gray-300">
      <thead>
        <tr class="bg-gray-200">
          <th class="border px-4 py-2">Nombre</th>
          <th class="border px-4 py-2">Descripción</th>
          <th class="border px-4 py-2">Precio</th>
          <th class="border px-4 py-2">Categoría</th>
          <th class="border px-4 py-2">Subcategoría</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in productos" :key="p.id_producto">
          <td class="border px-4 py-2">{{ p.nombre }}</td>
          <td class="border px-4 py-2">{{ p.descripcion }}</td>
          <td class="border px-4 py-2">{{ p.precio }}</td>
          <td class="border px-4 py-2">{{ p.id_categoria }}</td>
          <td class="border px-4 py-2">{{ p.id_subcategoria }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'
import type { Producto } from '@/types'

const productos = ref<Producto[]>([])

const obtenerProductos = async () => {
  const { data, error } = await supabase
    .from('productos')
    .select('id_producto, nombre, descripcion, precio, id_categoria, id_subcategoria')

  if (!error && data) {
    productos.value = data as Producto[]
  }
}

onMounted(() => obtenerProductos())
</script>
