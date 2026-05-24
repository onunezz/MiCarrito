import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from "../../data/productos.json";
import styles from "./ProductDetailContainer.module.css";

const traerProductoPorId = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const item = data.find((p) => p.id === Number(id));
      resolve(item);
    }, 500);
  });
};

export function ProductDetailContainer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    traerProductoPorId(id)
      .then((res) => {
        setProducto(res);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2>Cargando detalle de producto...</h2>;

  if (!producto) return <h2>El producto con ID {id} no existe.</h2>;

  return (
    <div>
      <h1>Detalle del producto {producto.id}</h1>
      <div className={styles.info}>
        <button className={styles.btnVolver} onClick={() => navigate(-1)}>
          ← Volver a la lista
        </button>
      </div>
      <div className={styles.detalleContainer}>
        <img src={producto.imagen} alt={producto.nombre} />
        <div className={styles.textContent}>
          <h1>${producto.precio}</h1>
          <h3>Stock disponible: {producto.stock}</h3>
          <p>{producto.descripcion}</p>
        </div>
      </div>
    </div>
  );
}
