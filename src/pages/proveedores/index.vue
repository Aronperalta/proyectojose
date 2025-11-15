<template>
  <div class="max-w-6xl mx-auto p-6">
    <h1 class="text-2xl font-bold mb-6">Proveedores</h1>

    <!-- Botón para crear proveedor -->
    <div class="mb-6 text-center">
      <RouterLink
        to="/proveedores/nuevo"
        class="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-all"
      >
        ➕ Crear Proveedor
      </RouterLink>
    </div>

    <!-- Tabla de proveedores -->
    <div v-if="proveedores.length === 0" class="text-center text-gray-500">
      No hay proveedores registrados aún.
    </div>

    <table v-else class="w-full border-collapse border border-gray-300">
      <thead>
        <tr class="bg-gray-200">
          <th class="border px-4 py-2">Nombre</th>
          <th class="border px-4 py-2">Teléfono</th>
          <th class="border px-4 py-2">Email</th>
          <th class="border px-4 py-2">Dirección</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in proveedores" :key="p.id_proveedor">
          <td class="border px-4 py-2">{{ p.nombre }}</td>
          <td class="border px-4 py-2">{{ p.telefono }}</td>
          <td class="border px-4 py-2">{{ p.email }}</td>
          <td class="border px-4 py-2">{{ p.direccion }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'
import type { Proveedor } from '@/types'

const proveedores = ref<Proveedor[]>([])

const obtenerProveedores = async () => {
  const { data, error } = await supabase
    .from('proveedores')
    .select('id_proveedor, nombre, telefono, email, direccion')

  if (!error && data) {
    proveedores.value = data as Proveedor[]
  }
}

onMounted(() => obtenerProveedores())
</script>
