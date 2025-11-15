<template>
  <div class="max-w-3xl mx-auto p-6">
    <h1 class="text-2xl font-bold mb-6">Detalle del Proveedor</h1>

    <div v-if="!proveedor" class="text-center text-gray-500">
      Cargando información del proveedor...
    </div>

    <div v-else class="bg-white p-6 rounded shadow space-y-4">
      <p><strong>Nombre:</strong> {{ proveedor.nombre }}</p>
      <p><strong>Teléfono:</strong> {{ proveedor.telefono }}</p>
      <p><strong>Email:</strong> {{ proveedor.email }}</p>
      <p><strong>Dirección:</strong> {{ proveedor.direccion }}</p>

      <!-- Productos asociados -->
      <div>
        <h2 class="text-xl font-semibold mt-6 mb-2">Productos de este proveedor</h2>
        <ul v-if="productos.length > 0" class="list-disc pl-6">
          <li v-for="p in productos" :key="p.id_producto">
            {{ p.nombre }} — S/ {{ p.precio }}
          </li>
        </ul>
        <p v-else class="text-gray-500">Este proveedor aún no tiene productos registrados.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '@/lib/supabaseClient'
import type { Proveedor, Producto } from '@/types'

const route = useRoute()

// Tipado correcto
const proveedor = ref<Proveedor | null>(null)
const productos = ref<Producto[]>([])

const obtenerProveedor = async () => {
  const { data, error } = await supabase
    .from('proveedores')
    .select('id_proveedor, nombre, telefono, email, direccion')
    .eq('id_proveedor', route.params.id)
    .single()

  if (!error && data) proveedor.value = data as Proveedor
}

const obtenerProductos = async () => {
  const { data, error } = await supabase
    .from('productos')
    .select('id_producto, nombre, precio, id_categoria, id_subcategoria')
    .eq('id_proveedor', route.params.id)

  if (!error && data) productos.value = data as Producto[]
}

onMounted(() => {
  obtenerProveedor()
  obtenerProductos()
})
</script>
