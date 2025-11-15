<template>
  <div class="max-w-6xl mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6">Dashboard</h1>

    <!-- Tarjetas de resumen -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <div class="bg-white p-6 rounded shadow text-center">
        <h2 class="text-lg font-semibold">Productos</h2>
        <p class="text-2xl font-bold text-blue-600">{{ totalProductos }}</p>
      </div>

      <div class="bg-white p-6 rounded shadow text-center">
        <h2 class="text-lg font-semibold">Stock Total</h2>
        <p class="text-2xl font-bold text-green-600">{{ stockTotal }}</p>
      </div>

      <div class="bg-white p-6 rounded shadow text-center">
        <h2 class="text-lg font-semibold">Proveedores</h2>
        <p class="text-2xl font-bold text-purple-600">{{ totalProveedores }}</p>
      </div>
    </div>

    <!-- Últimos movimientos de inventario -->
    <div class="bg-white p-6 rounded shadow">
      <h2 class="text-xl font-semibold mb-4">Últimos Movimientos de Inventario</h2>
      <table v-if="movimientos.length > 0" class="w-full border-collapse border border-gray-300">
        <thead>
          <tr class="bg-gray-200">
            <th class="border px-4 py-2">Producto</th>
            <th class="border px-4 py-2">Tipo</th>
            <th class="border px-4 py-2">Cantidad</th>
            <th class="border px-4 py-2">Fecha</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="m in movimientos" :key="m.id_inventario">
            <td class="border px-4 py-2">{{ m.productos?.nombre }}</td>
            <td class="border px-4 py-2">
              <span :class="m.tipo_movimiento === 'entrada' ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'">
                {{ m.tipo_movimiento }}
              </span>
            </td>
            <td class="border px-4 py-2">{{ m.cantidad }}</td>
            <td class="border px-4 py-2">{{ new Date(m.fecha).toLocaleDateString() }}</td>
          </tr>
        </tbody>
      </table>
      <p v-else class="text-gray-500">No hay movimientos recientes.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'
import type { Movimiento } from '@/types'

const totalProductos = ref<number>(0)
const stockTotal = ref<number>(0)
const totalProveedores = ref<number>(0)
const movimientos = ref<Movimiento[]>([])

const cargarDatos = async () => {
  // Total de productos
  const { count: countProductos } = await supabase
    .from('productos')
    .select('*', { count: 'exact', head: true })
  totalProductos.value = countProductos || 0

  // Stock total (entradas - salidas)
  const { data: inventario } = await supabase
    .from('inventario')
    .select('cantidad, tipo_movimiento')

  if (inventario) {
    const entradas = inventario
      .filter(i => i.tipo_movimiento === 'entrada')
      .reduce((acc, i) => acc + i.cantidad, 0)

    const salidas = inventario
      .filter(i => i.tipo_movimiento === 'salida')
      .reduce((acc, i) => acc + i.cantidad, 0)

    stockTotal.value = entradas - salidas
  }

  // Total de proveedores
  const { count: countProveedores } = await supabase
    .from('proveedores')
    .select('*', { count: 'exact', head: true })
  totalProveedores.value = countProveedores || 0

  // Últimos movimientos
  const { data: movs } = await supabase
    .from('inventario')
    .select('id_inventario, tipo_movimiento, cantidad, fecha, productos ( nombre )')
    .order('fecha', { ascending: false })
    .limit(5)

  if (movs) {
    movimientos.value = movs.map(m => ({
      ...m,
      productos: m.productos ? m.productos[0] : undefined   // ← normalizamos a objeto único
    })) as Movimiento[]
  }
}

onMounted(() => cargarDatos())
</script>
