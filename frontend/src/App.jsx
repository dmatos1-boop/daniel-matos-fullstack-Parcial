import { useState, useEffect } from "react";
import Header from "./components/Header";
import ListaProductos from "./components/ListaProductos";
import FormularioProducto from "./components/FormularioProducto";
import "./App.css";

/*
  COMPONENTE PRINCIPAL - App
  Se conecta al backend en http://localhost:3000
  y gestiona el estado de los productos.
*/
function App() {
  // Estado que almacena la lista de productos traída del backend
  const [productos, setProductos] = useState([]);

  // Estado para mostrar mensajes de éxito o error
  const [mensaje, setMensaje] = useState("");

  // URL base del backend
  const API_URL = "http://localhost:3000/api/productos";

  /*
    useEffect se ejecuta al cargar la página.
    Llama a la función cargarProductos automáticamente.
  */
  useEffect(() => {
    cargarProductos();
  }, []);

  // Función que consume el GET /api/productos del backend
  async function cargarProductos() {
    try {
      const respuesta = await fetch(API_URL);
      const datos = await respuesta.json();
      setProductos(datos);
    } catch (error) {
      setMensaje("Error al conectar con el servidor");
    }
  }

  // Función que consume el POST /api/productos del backend
  async function agregarProducto(nuevoProducto) {
    try {
      const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoProducto),
      });
      const datos = await respuesta.json();
      setProductos([...productos, datos]);
      setMensaje("✅ Producto agregado correctamente");
      setTimeout(() => setMensaje(""), 3000);
    } catch (error) {
      setMensaje("❌ Error al agregar el producto");
    }
  }

  // Función que consume el DELETE /api/productos/:id del backend
  async function eliminarProducto(id) {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setProductos(productos.filter((p) => p.id !== id));
      setMensaje("✅ Producto eliminado correctamente");
      setTimeout(() => setMensaje(""), 3000);
    } catch (error) {
      setMensaje("❌ Error al eliminar el producto");
    }
  }

  return (
    <div className="app-container">
      {/* Componente 1: Encabezado */}
      <Header />

      {/* Mensaje de éxito o error */}
      {mensaje && <div className="mensaje">{mensaje}</div>}

      <div className="contenido">
        {/* Componente 2: Formulario para agregar productos */}
        <FormularioProducto onAgregar={agregarProducto} />

        {/* Componente 3: Lista de productos del backend */}
        <ListaProductos productos={productos} onEliminar={eliminarProducto} />
      </div>
    </div>
  );
}

export default App;