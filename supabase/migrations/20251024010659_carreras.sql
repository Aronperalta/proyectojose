-- ==============================================
-- 📦 BASE DE DATOS: Tienda Veterinaria
-- ==============================================

CREATE TABLE categorias (
  id_categoria INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre VARCHAR(250) NOT NULL,
  descripcion TEXT
);

CREATE TABLE subcategorias (
  id_subcategoria INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre VARCHAR(250) NOT NULL,
  descripcion TEXT,
  id_categoria INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (id_categoria) REFERENCES categorias (id_categoria) ON DELETE RESTRICT
);

CREATE TABLE productos (
  id_producto INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre VARCHAR(250) NOT NULL,
  descripcion TEXT,
  id_categoria INTEGER NOT NULL,
  id_subcategoria INTEGER NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  update_at TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (id_categoria) REFERENCES categorias (id_categoria) ON DELETE RESTRICT,
  FOREIGN KEY (id_subcategoria) REFERENCES subcategorias (id_subcategoria) ON DELETE RESTRICT
);

-- 👇 NUEVA TABLA DETALLE PRODUCTO
CREATE TABLE detalle_producto (
  id_detalle INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  id_producto INTEGER NOT NULL,
  marca VARCHAR(100),
  peso VARCHAR(50),
  tamaño VARCHAR(50),
  ingredientes TEXT,
  pais_origen VARCHAR(100),
  garantia VARCHAR(100),
  informacion_adicional TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  update_at TIMESTAMP DEFAULT NOW(),  -- ✅ columna añadida
  FOREIGN KEY (id_producto) REFERENCES productos (id_producto) ON DELETE RESTRICT
);


CREATE TABLE stock (
  id_stock INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  id_producto INTEGER NOT NULL,
  cantidad INTEGER NOT NULL,
  fecha_actualizacion TIMESTAMP DEFAULT NOW(),
  create_at TIMESTAMP DEFAULT NOW(),
  update_at TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (id_producto) REFERENCES productos (id_producto) ON DELETE RESTRICT
);

CREATE TABLE inventario (
  id_inventario INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  id_producto INTEGER NOT NULL,
  tipo_movimiento VARCHAR(50),
  cantidad INTEGER,
  motivo TEXT,
  fecha TIMESTAMP DEFAULT NOW(),
  usuario VARCHAR(100),
  FOREIGN KEY (id_producto) REFERENCES productos (id_producto) ON DELETE RESTRICT
);

CREATE TABLE proveedores (
  id_proveedor INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre VARCHAR(250),
  telefono VARCHAR(50),
  email VARCHAR(100),
  direccion TEXT
);

CREATE TABLE producto_proveedor (
  id_producto INTEGER NOT NULL,
  id_proveedor INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (id_producto, id_proveedor),
  FOREIGN KEY (id_producto) REFERENCES productos (id_producto) ON DELETE RESTRICT,
  FOREIGN KEY (id_proveedor) REFERENCES proveedores (id_proveedor) ON DELETE RESTRICT
);
