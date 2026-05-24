import React from "react";
import styles from "./FormularioProducto.module.css";

export function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio,
  manejarCambioImagen,
}) {
  return (
    <div>
      <h1>Cargar productos</h1>
      <div className={styles.contForm}>
        <form className={styles.formStyle} onSubmit={manejarEnvio}>
          <h3>Agregar Nuevo Producto</h3>
          <div>
            <label>Nombre del producto: </label>
            <input
              type="text"
              placeholder="Ej: Teclado mecánico"
              name="nombre"
              value={datosForm.nombre}
              onChange={manejarCambio}
            />
          </div>
          <div>
            <label>Precio: </label>
            <input
              type="number"
              placeholder="Ej: 95"
              name="precio"
              value={datosForm.precio}
              onChange={manejarCambio}
            />
          </div>
          <div>
            <label>Stock: </label>
            <input
              type="number"
              placeholder="Ej: 5"
              name="stock"
              value={datosForm.stock}
              onChange={manejarCambio}
            />
          </div>
          <div>
            <label>
              Imagen: <br />
            </label>
            <input
              type="file"
              placeholder="Ej: https://..."
              name="imagen"
              onChange={manejarCambioImagen}
            />
          </div>
          <button type="submit">Guardar producto</button>
        </form>
      </div>
    </div>
  );
}
