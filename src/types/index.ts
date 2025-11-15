// Tipos globales para la aplicación veterinaria

// Producto
export interface Producto {
  id_producto: number
  nombre: string
  descripcion?: string
  precio: number
  id_categoria: number
  id_subcategoria: number
  id_proveedor?: number
  activo: boolean
  created_at: string
  update_at: string
}

// Proveedor
export interface Proveedor {
  id_proveedor: number
  nombre: string
  telefono: string
  email: string
  direccion: string
  created_at?: string
}

// Movimiento de Inventario
export interface Movimiento {
  id_inventario: number
  tipo_movimiento: 'entrada' | 'salida'
  cantidad: number
  motivo?: string
  fecha: string
  usuario?: string
  productos?: { nombre: string }
}
