<template>
  <div class="max-w-3xl mx-auto p-6">
    <h1 class="text-2xl font-bold text-center mb-6">Registrar Nuevo Proveedor</h1>

    <form @submit.prevent="registrarProveedor" class="space-y-4 bg-white p-6 rounded shadow">
      <div>
        <label class="block font-semibold mb-1">Nombre</label>
        <input type="text" v-model="nombre" class="w-full border rounded p-2" required />
      </div>

      <div>
        <label class="block font-semibold mb-1">Teléfono</label>
        <input type="text" v-model="telefono" class="w-full border rounded p-2" required />
      </div>

      <div>
        <label class="block font-semibold mb-1">Email</label>
        <input type="email" v-model="email" class="w-full border rounded p-2" required />
      </div>

      <div>
        <label class="block font-semibold mb-1">Dirección</label>
        <input type="text" v-model="direccion" class="w-full border rounded p-2" required />
      </div>

      <div class="text-center">
        <button type="submit" :disabled="loading" class="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:opacity-50">
          ➕ Registrar Proveedor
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
const telefono = ref('')
const email = ref('')
const direccion = ref('')
const mensaje = ref('')
const error = ref('')
const loading = ref(false)

const registrarProveedor = async () => {
  if (!nombre.value || !telefono.value || !email.value || !direccion.value) {
    error.value = 'Todos los campos son obligatorios'
    return
  }
  loading.value = true
  const { error: dbError } = await supabase.from('proveedores').insert({
    nombre: nombre.value,
    telefono: telefono.value,
    email: email.value,
    direccion: direccion.value,
    created_at: new Date().toISOString()
  })
  loading.value = false
  if (dbError) {
    error.value = `Error al registrar proveedor: ${dbError.message}`
  } else {
    mensaje.value = '✅ Proveedor registrado correctamente'
    nombre.value = ''
    telefono.value = ''
    email.value = ''
    direccion.value = ''
  }
}
</script>
