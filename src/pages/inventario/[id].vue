<template>
  <div class="max-w-3xl mx-auto p-6">
    <h1 class="text-2xl font-bold mb-6">Detalle del Movimiento</h1>

    <div v-if="!movimiento" class="text-center text-gray-500">
      Cargando información del movimiento...
    </div>

    <div v-else class="bg-white p-6 rounded shadow space-y-4">
      <p><strong>Producto:</strong> {{ movimiento.productos?.nombre }}</p>
      <p><strong>Tipo de Movimiento:</strong>
        <span :class="movimiento.tipo_movimiento === 'entrada' ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'">
          {{ movimiento.tipo_movimiento }}
        </span>
      </p>
      <p><strong>Cantidad:</strong> {{ movimiento.cantidad }}</p>
      <p><strong>Motivo:</strong> {{ movimiento.motivo }}</p>
      <p><strong>Fecha:</strong> {{ new Date(movimiento.fecha).toLocaleDateString() }}</p>
      <p><strong>Usuario:</strong> {{ movimiento.usuario }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '@/lib/supabaseClient'
import type { Movimiento } from '@/types'

const route = useRoute()
const movimiento = ref<Movimiento | null>(null)

const obtenerMovimiento = async () => {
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
    .eq('id_inventario', route.params.id)
    .single()

  if (!error && data) {
    // Normalizamos productos a objeto único
    movimiento.value = {
      ...data,
      productos: data.productos ? data.productos[0] : undefined
    } as Movimiento
  }
}

onMounted(() => obtenerMovimiento())
</script>
