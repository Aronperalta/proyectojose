<template>
  <div class="max-w-3xl mx-auto p-6">
    <h1 class="text-2xl font-bold text-center mb-6">Registrar Movimiento de Inventario</h1>

    <form @submit.prevent="registrarMovimiento" class="space-y-4 bg-white p-6 rounded shadow">
      <!-- Producto -->
      <div>
        <label class="block font-semibold mb-1">Producto</label>
        <select v-model="idProducto" class="w-full border rounded p-2" required>
          <option disabled value="">Seleccione un producto</option>
          <option v-for="p in productos" :key="p.id_producto" :value="p.id_producto">
            {{ p.nombre }}
          </option>
        </select>
      </div>

      <!-- Tipo de movimiento -->
      <div>
        <label class="block font-semibold mb-1">Tipo de Movimiento</label>
        <select v-model="tipoMovimiento" class="w-full border rounded p-2" required>
          <option disabled value="">Seleccione tipo</option>
          <option value="entrada">Entrada</option>
          <option value="salida">Salida</option>
        </select>
      </div>

      <!-- Cantidad -->
      <div>
        <label class="block font-semibold mb-1">Cantidad</label>
        <input type="number" v-model="cantidad" class="w-full border rounded p-2" min="1" required />
      </div>

      <!-- Motivo -->
      <div>
        <label class="block font-semibold mb-1">Motivo</label>
        <textarea v-model="motivo" class="w-full border rounded p-2" required></textarea>
      </div>

      <!-- Usuario -->
      <div>
        <label class="block font-semibold mb-1">Usuario</label>
        <input type="text" v-model="usuario" class="w-full border rounded p-2" required />
      </div>

      <!-- Botón -->
      <div class="text-center">
        <button type="submit" :disabled="loading" class="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:opacity-50">
          Registrar Movimiento
        </button>
      </div>
    </form>

    <!-- Mensajes -->
    <div v-if="mensaje" class="mt-4 text-green-600 text-center">{{ mensaje }}</div>
    <div v-if="error" class="mt-4 text-red-600 text-center">{{ error }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'
import type { Producto } from '@/types'

const productos = ref<Producto[]>([])
const idProducto = ref<number | null>(null)
const tipoMovimiento = ref<'entrada' | 'salida' | ''>('')
const cantidad = ref<number | null>(null)
const motivo = ref('')
const usuario = ref('')
const mensaje = ref('')
const error = ref('')
const loading = ref(false)

const obtenerProductos = async () => {
  const { data, error: dbError } = await supabase.from('productos').select('id_producto, nombre')
  if (!dbError && data) productos.value = data as Producto[]
}

const registrarMovimiento = async () => {
  if (!idProducto.value || !tipoMovimiento.value || !cantidad.value || !motivo.value || !usuario.value) {
    error.value = 'Todos los campos son obligatorios'
    return
  }
  loading.value = true
  const { error: dbError } = await supabase.from('inventario').insert({
    id_producto: idProducto.value,
    tipo_movimiento: tipoMovimiento.value,
    cantidad: cantidad.value,
    motivo: motivo.value,
    fecha: new Date().toISOString(),
    usuario: usuario.value
  })
  loading.value = false
  if (dbError) {
    error.value = `Error al registrar movimiento: ${dbError.message}`
  } else {
    mensaje.value = '✅ Movimiento registrado correctamente'
    idProducto.value = null
    tipoMovimiento.value = ''
    cantidad.value = null
    motivo.value = ''
    usuario.value = ''
  }
}

onMounted(() => obtenerProductos())
</script>
