<template>
  <div class="max-w-5xl mx-auto p-6">
    <h1 class="text-2xl font-bold mb-6">Inventario</h1>

    <!-- Botón para registrar nuevo movimiento -->
    <div class="mb-6 text-center">
      <RouterLink
        to="/inventario/nuevo"
        class="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-all"
      >
        ➕ Registrar Movimiento
      </RouterLink>
    </div>

    <!-- Tabla de movimientos -->
    <div v-if="movimientos.length === 0" class="text-center text-gray-500">
      No hay movimientos de inventario registrados aún.
    </div>

    <table v-else class="w-full border-collapse border border-gray-300">
      <thead>
        <tr class="bg-gray-200">
          <th class="border px-4 py-2">Producto</th>
          <th class="border px-4 py-2">Tipo</th>
          <th class="border px-4 py-2">Cantidad</th>
          <th class="border px-4 py-2">Motivo</th>
          <th class="border px-4 py-2">Fecha</th>
          <th class="border px-4 py-2">Usuario</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="m in movimientos" :key="m.id_inventario">
          <td class="border px-4 py-2">{{ m.productos?.nombre }}</td>
          <td class="border px-4 py-2">
            <span
              :class="m.tipo_movimiento === 'entrada' ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'"
            >
              {{ m.tipo_movimiento }}
            </span>
          </td>
          <td class="border px-4 py-2">{{ m.cantidad }}</td>
          <td class="border px-4 py-2">{{ m.motivo }}</td>
          <td class="border px-4 py-2">{{ new Date(m.fecha).toLocaleDateString() }}</td>
          <td class="border px-4 py-2">{{ m.usuario }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'
import type { Movimiento } from '@/types'

const movimientos = ref<Movimiento[]>([])

const obtenerMovimientos = async () => {
  const { data, error } = await supabase
    .from('inventario')
    .select(`
      id_inventario,
      tipo_movimiento,
      cantidad,
      motivo,
      fecha,
      usuario,
      productos ( nombre )
    `)
    .order('fecha', { ascending: false })

  if (!error && data) {
    // Normalizamos productos a objeto único
    movimientos.value = data.map(m => ({
      ...m,
      productos: m.productos ? m.productos[0] : undefined
    })) as Movimiento[]
  }
}

onMounted(() => obtenerMovimientos())
</script>
