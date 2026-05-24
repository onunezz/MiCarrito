import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Item.module.css";
export function Item({ id, nombre, precio, stock, imagen }) {
  const [cantidad, setCantidad] = useState(0);
  const [favorito, setFavorito] = useState(false);
  const incrementar = () => {
    setCantidad(cantidad + 1);
  };
  const decrementar = () => {
    setCantidad(cantidad - 1);
  };
  const agregarAlCarrito = () => {
    alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito!`);
  };
  const marcarComoFavorito = () => {
    if (favorito === false) {
      setFavorito(true);
    } else {
      setFavorito(false);
    }
  };
  return (
    <div className={styles.item}>
      <img src={imagen} alt={nombre} />
      <h3>{nombre}</h3>
      <p>Precio: ${precio}</p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "10px 0",
        }}
      >
        <button onClick={decrementar}>-</button>
        <p style={{ margin: "0 10px" }}>{cantidad}</p>
        <button onClick={incrementar}>+</button>
      </div>

      <div className={styles.acciones}>
        <button onClick={agregarAlCarrito} className={styles.btnCarrito}>
          Agregar al carrito
        </button>
        <span onClick={marcarComoFavorito} className={styles.btnFav}>
          {favorito ? "💫" : "☆"}
        </span>
        <Link to={`/producto/${id}`} className={styles.btnVerMas}>
          Ver más
        </Link>
      </div>
    </div>
  );
}
