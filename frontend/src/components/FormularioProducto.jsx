import { useState } from "react";

/*
  COMPONENTE 3 - FormularioProducto
  Permite agregar un nuevo producto.
  Cuando el usuario envía el formulario llama a onAgregar
  que está definida en App y hace el POST al backend.
*/
function FormularioProducto({ onAgregar }) {
  // Estado del formulario
  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    categoria: "",
  });

  // Actualiza el estado cuando el usuario escribe
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Envía los datos al componente padre (App)
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nombre || !form.precio || !form.categoria) return;
    onAgregar({ ...form, precio: parseInt(form.precio) });
    setForm({ nombre: "", precio: "", categoria: "" });
  }

  return (
    <div className="tarjeta">
      <h2 className="seccion-titulo">Agregar producto</h2>
      <form onSubmit={handleSubmit} className="formulario">
        <input
          className="input"
          type="text"
          name="nombre"
          placeholder="Nombre del producto"
          value={form.nombre}
          onChange={handleChange}
        />
        <input
          className="input"
          type="number"
          name="precio"
          placeholder="Precio"
          value={form.precio}
          onChange={handleChange}
        />
        <input
          className="input"
          type="text"
          name="categoria"
          placeholder="Categoría"
          value={form.categoria}
          onChange={handleChange}
        />
        <button className="btn-agregar" type="submit">
          Agregar producto
        </button>
      </form>
    </div>
  );
}
export default FormularioProducto;