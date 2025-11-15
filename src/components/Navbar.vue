<template>
  <nav class="bg-black text-white px-6 py-3 shadow-md">
    <div class="max-w-6xl mx-auto flex justify-between items-center">
      <!-- Logo -->
      <RouterLink to="/" class="text-xl font-bold hover:text-gray-300">
        🐾 Veterinaria
      </RouterLink>

      <!-- Links -->
      <div class="space-x-6">
        <RouterLink to="/" class="hover:text-gray-300">Dashboard</RouterLink>
        <RouterLink to="/inventario" class="hover:text-gray-300">Inventario</RouterLink>
        <RouterLink to="/productos" class="hover:text-gray-300">Productos</RouterLink>
        <RouterLink to="/proveedores" class="hover:text-gray-300">Proveedores</RouterLink>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
// No necesitas lógica adicional aquí, solo los RouterLink
</script>

<style scoped>
nav {
  position: sticky;
  top: 0;
  z-index: 50;
}
</style>
