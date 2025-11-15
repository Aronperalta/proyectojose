<template>
  <div class="max-w-3xl mx-auto p-6">
    <h1 class="text-2xl font-bold text-center mb-6">Registrar Nuevo Producto</h1>

    <form @submit.prevent="registrarProducto" class="space-y-4 bg-white p-6 rounded shadow">
      <div>
        <label class="block font-semibold mb-1">Nombre</label>
        <input type="text" v-model="nombre" class="w-full border rounded p-2" required />
      </div>

      <div>
        <label class="block font-semibold mb-1">Descripción</label>
        <textarea v-model="descripcion" class="w-full border rounded p-2" required></textarea>
      </div>

      <div>
        <label class="block font-semibold mb-1">Precio</label>
        <input type="number" v-model="precio" class="w-full border rounded p-2" min="1" step="0.01" required />
      </div>

      <div class="text-center">
        <button type="submit" :disabled="loading" class="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:opacity-50">
          ➕ Crear Producto
        </button>
      </div>
    </form>

    <div v-if="mensaje" class="mt-4 text-green-600 text-center">{{ mensaje }}</div>
    <div v-if="error" class="mt-4 text-red-600 text-center">{{ error }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { supabase } from '@/lib/supabaseClient'

const nombre = ref('')
const descripcion = ref('')
const precio = ref<number | null>(null)
const mensaje = ref('')
const error = ref('')
const loading = ref(false)

const registrarProducto = async () => {
  if (!nombre.value || !descripcion.value || !precio.value) {
    error.value = 'Todos los campos son obligatorios'
    return
  }
  loading.value = true
  const { error: dbError } = await supabase.from('productos').insert({
    nombre: nombre.value,
    descripcion: descripcion.value,
    precio: precio.value,
    activo: true,
    created_at: new Date().toISOString(),
    update_at: new Date().toISOString()
  })
  loading.value = false
  if (dbError) {
    error.value = `Error al registrar producto: ${dbError.message}`
  } else {
    mensaje.value = '✅ Producto registrado correctamente'
    nombre.value = ''
    descripcion.value = ''
    precio.value = null
  }
}
</script>
