/*
  COMPONENTE 2 - ListaProductos
  Recibe el arreglo de productos desde App y los muestra.
  Cada producto tiene un botón para eliminar que llama a onEliminar.
*/
function ListaProductos({ productos, onEliminar }) {
  return (
    <div className="tarjeta">
      <h2 className="seccion-titulo">Productos ({productos.length})</h2>

      {/* Si no hay productos muestra un mensaje */}
      {productos.length === 0 && (
        <p className="vacio">No hay productos disponibles</p>
      )}

      {/* Recorre y muestra cada producto */}
      {productos.map((producto) => (
        <div key={producto.id} className="producto">
          <div className="producto-info">
            <span className="producto-nombre">{producto.nombre}</span>
            <span className="producto-categoria">{producto.categoria}</span>
          </div>
          <div className="producto-derecha">
            <span className="producto-precio">
              ${producto.precio.toLocaleString()}
            </span>
            {/* Botón que llama a eliminarProducto en App */}
            <button
              className="btn-eliminar"
              onClick={() => onEliminar(producto.id)}
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
export default ListaProductos;