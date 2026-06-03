// Importamos Express para crear el servidor
const express = require('express');

// Importamos CORS para permitir conexiones desde el frontend
const cors = require('cors');

// Creamos la aplicación Express
const app = express();

// Definimos el puerto donde correrá el servidor
const PORT = 3000;

// Middleware: permite recibir datos en formato JSON
app.use(express.json());

// Middleware: permite que el frontend (otro puerto) pueda consumir esta API
app.use(cors());

// =============================================
// DATOS - Arreglo de productos (simula una BD)
// =============================================
const productos = [
  { id: 1, nombre: 'Laptop HP', precio: 2500000, categoria: 'Tecnología' },
  { id: 2, nombre: 'Mouse Inalámbrico', precio: 85000, categoria: 'Tecnología' },
  { id: 3, nombre: 'Teclado Mecánico', precio: 320000, categoria: 'Tecnología' },
  { id: 4, nombre: 'Monitor 24"', precio: 1200000, categoria: 'Tecnología' },
  { id: 5, nombre: 'Audífonos Sony', precio: 450000, categoria: 'Audio' },
];

// =============================================
// RUTAS - Endpoints de la API
// =============================================

// GET / → Ruta principal, verifica que el servidor funciona
app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor corriendo correctamente ✅' });
});

// GET /api/productos → Devuelve todos los productos
app.get('/api/productos', (req, res) => {
  res.json(productos);
});

// GET /api/productos/:id → Devuelve un producto por su ID
app.get('/api/productos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const producto = productos.find(p => p.id === id);

  if (!producto) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }

  res.json(producto);
});

// POST /api/productos → Agrega un nuevo producto
app.post('/api/productos', (req, res) => {
  const { nombre, precio, categoria } = req.body;

  const nuevo = {
    id: productos.length + 1,
    nombre,
    precio,
    categoria
  };

  productos.push(nuevo);
  res.status(201).json(nuevo);
});

// DELETE /api/productos/:id → Elimina un producto por ID
app.delete('/api/productos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = productos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }

  productos.splice(index, 1);
  res.json({ mensaje: 'Producto eliminado correctamente' });
});

// =============================================
// INICIAR SERVIDOR
// =============================================
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});