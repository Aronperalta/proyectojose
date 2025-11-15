import { createClient } from "@supabase/supabase-js";

// =======================================
// 🔧 CONFIGURACIÓN DE SUPABASE
// =======================================
const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SERVICE_ROL_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error("❌ Faltan las variables VITE_SUPABASE_URL o SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

// =======================================
// 🧹 LIMPIEZA DE TABLAS
// =======================================
const clearTables = async () => {
  console.log("🧹 Limpiando todas las tablas...");
  await supabase.from("inventario").delete();
  await supabase.from("producto_proveedor").delete();
  await supabase.from("stock").delete();
  await supabase.from("detalle_producto").delete();
  await supabase.from("productos").delete();
  await supabase.from("proveedores").delete();
  await supabase.from("subcategorias").delete();
  await supabase.from("categorias").delete();
  console.log("✅ Todas las tablas vaciadas correctamente.");
};

// =======================================
// 🚀 EJECUCIÓN DEL SEED
// =======================================
(async () => {
  try {
    await clearTables();
    console.log("🎉 Base de datos inicializada en cero 🐾");
  } catch (error) {
    console.error(`🚨 Error al limpiar: ${error.message}`);
    process.exit(1);
  }
})();

// =======================================
// 🧱 SEEDERS INDIVIDUALES
// =======================================

// 🐶 Categorías
const seedCategorias = async () => {
  console.log("📦 Insertando categorías...");
  const categorias = [
    { nombre: "Alimentos", descripcion: "Comida para mascotas" },
    { nombre: "Medicamentos", descripcion: "Productos veterinarios" },
    { nombre: "Juguetes", descripcion: "Artículos recreativos" },
    { nombre: "Accesorios", descripcion: "Collares, correas, camas, etc." },
  ];

  const { data, error } = await supabase
    .from("categorias")
    .insert(categorias)
    .select("id_categoria");

  if (error) throw error;
  console.log(`✅ ${data.length} categorías insertadas.`);
  return data;
};

// 🐕 Subcategorías
const seedSubcategorias = async (categorias) => {
  console.log("📂 Insertando subcategorías...");
  const subcategorias = categorias.flatMap((c) =>
    Array.from({ length: 2 }).map(() => ({
      nombre: faker.commerce.department(),
      descripcion: faker.commerce.productDescription(),
      id_categoria: c.id_categoria,
      created_at: faker.date.recent().toISOString(),
    }))
  );

  const { data, error } = await supabase
    .from("subcategorias")
    .insert(subcategorias)
    .select("id_subcategoria");

  if (error) throw error;
  console.log(`✅ ${data.length} subcategorías insertadas.`);
  return data;
};

// 🚚 Proveedores
const seedProveedores = async (num) => {
  console.log(`🏭 Insertando ${num} proveedores...`);
  const proveedores = Array.from({ length: num }, () => ({
    nombre: faker.company.name(),
    telefono: faker.phone.number("+51 9########"),
    email: faker.internet.email(),
    direccion: faker.location.streetAddress(),
  }));

  const { data, error } = await supabase
    .from("proveedores")
    .insert(proveedores)
    .select("id_proveedor");

  if (error) throw error;
  console.log(`✅ ${data.length} proveedores insertados.`);
  return data;
};

// 🧴 Productos
const seedProductos = async (num, categorias, subcategorias) => {
  console.log(`🛒 Insertando ${num} productos...`);
  const productos = Array.from({ length: num }, () => ({
    nombre: faker.commerce.productName(),
    descripcion: faker.commerce.productDescription(),
    id_categoria: faker.helpers.arrayElement(categorias).id_categoria,
    id_subcategoria: faker.helpers.arrayElement(subcategorias).id_subcategoria,
    precio: Number(faker.commerce.price({ min: 10, max: 500, dec: 2 })),
    activo: faker.datatype.boolean(),
    created_at: faker.date.recent().toISOString(),
    update_at: faker.date.recent().toISOString(),
  }));

  const { data, error } = await supabase
    .from("productos")
    .insert(productos)
    .select("id_producto");

  if (error) throw error;
  console.log(`✅ ${data.length} productos insertados.`);
  return data;
};

// 🧾 Detalle del producto
const seedDetalleProducto = async (productos) => {
  console.log("🧾 Insertando detalles de productos...");
  const detalles = productos.map((p) => ({
    id_producto: p.id_producto,
    marca: faker.company.name(),
    peso: faker.number.int({ min: 1, max: 20 }) + " kg",
    tamaño: faker.helpers.arrayElement(["Pequeño", "Mediano", "Grande"]),
    ingredientes: faker.commerce.productMaterial(),
    pais_origen: faker.location.country(),
    garantia: faker.helpers.arrayElement(["6 meses", "1 año", "Sin garantía"]),
    informacion_adicional: faker.lorem.sentence(),
    created_at: faker.date.recent().toISOString(),
    update_at: faker.date.recent().toISOString(),
  }));

  const { error } = await supabase.from("detalle_producto").insert(detalles);
  if (error) throw error;
  console.log(`✅ ${detalles.length} detalles de producto insertados.`);
};

// 📦 Stock
const seedStock = async (productos) => {
  console.log("📊 Insertando stock inicial...");
  const stock = productos.map((p) => ({
    id_producto: p.id_producto,
    cantidad: faker.number.int({ min: 10, max: 200 }),
    fecha_actualizacion: faker.date.recent().toISOString(),
    create_at: faker.date.recent().toISOString(),
    update_at: faker.date.recent().toISOString(),
  }));

  const { error } = await supabase.from("stock").insert(stock);
  if (error) throw error;
  console.log(`✅ ${stock.length} registros de stock insertados.`);
};

// 🔗 Producto-Proveedor
const seedProductoProveedor = async (productos, proveedores) => {
  console.log("🔗 Relacionando productos con proveedores...");
  const relaciones = productos.flatMap((p) =>
    faker.helpers
      .arrayElements(proveedores, faker.number.int({ min: 1, max: 2 }))
      .map((prov) => ({
        id_producto: p.id_producto,
        id_proveedor: prov.id_proveedor,
        created_at: faker.date.recent().toISOString(),
      }))
  );

  const { error } = await supabase.from("producto_proveedor").insert(relaciones);
  if (error) throw error;
  console.log(`✅ ${relaciones.length} relaciones producto-proveedor insertadas.`);
};

// 📈 Movimientos de inventario
const seedInventario = async (productos) => {
  console.log("📦 Insertando movimientos de inventario...");
  const movimientos = productos.flatMap((p) =>
    Array.from({ length: faker.number.int({ min: 1, max: 4 }) }).map(() => ({
      id_producto: p.id_producto,
      tipo_movimiento: faker.helpers.arrayElement(["entrada", "salida"]),
      cantidad: faker.number.int({ min: 1, max: 50 }),
      motivo: faker.lorem.sentence(),
      fecha: faker.date.recent().toISOString(),
      usuario: faker.person.firstName(),
    }))
  );

  const { error } = await supabase.from("inventario").insert(movimientos);
  if (error) throw error;
  console.log(`✅ ${movimientos.length} movimientos de inventario insertados.`);
};

// =======================================
// 🚀 EJECUCIÓN DEL SEED
// =======================================
(async () => {
  try {
    await clearTables();

    console.log("🔄 Iniciando nuevo seed para tienda veterinaria...");
    const categorias = await seedCategorias();
    const subcategorias = await seedSubcategorias(categorias);
    const proveedores = await seedProveedores(5);
    const productos = await seedProductos(15, categorias, subcategorias);

    await seedDetalleProducto(productos);
    await seedStock(productos);
    await seedProductoProveedor(productos, proveedores);
    await seedInventario(productos);

    console.log("🎉 Seed completado correctamente para Tienda Veterinaria 🐾");
  } catch (error) {
    console.error(`🚨 Error en el seed: ${error.message}`);
    process.exit(1);
  }
})();
