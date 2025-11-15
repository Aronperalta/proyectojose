import { createRouter, createWebHistory } from "vue-router"

import Dashboard from "@/pages/index.vue"
import Inventario from "@/pages/inventario/index.vue"


import Productos from "@/pages/productos/index.vue"
import ProductoNuevo from "@/pages/productos/nuevo.vue"
import Proveedores from "@/pages/proveedores/index.vue"
import ProveedorNuevo from "@/pages/proveedores/nuevo.vue"

const routes = [
  { path: "/", component: Dashboard },
  { path: "/inventario", component: Inventario },
  { path: "/productos", component: Productos },
  { path: "/productos/nuevo", component: ProductoNuevo },
  { path: "/proveedores", component: Proveedores },
  { path: "/proveedores/nuevo", component: ProveedorNuevo },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
