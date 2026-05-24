import { useState, useEffect } from "react";
import { ItemList } from "../ItemList/ItemList";
import styles from "./ItemListContainer.module.css";
import data from "../../data/productos.json";

const traerProductos = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, 500);
  });
};

export function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    traerProductos()
      .then((res) => {
        setProductos(res);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className={styles.subtitulo}>Cargando productos...</h2>;
  }

  return (
    <div>
      <h1>Productos destacados</h1>
      <div className={styles.productos}>
        <ItemList productos={productos} />
      </div>
    </div>
  );
}
