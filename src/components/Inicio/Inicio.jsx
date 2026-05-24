import styles from "./Inicio.module.css";

function Inicio() {
  return (
    <div>
      <h1>Página de Inicio</h1>
      <div className={styles.contenedor}>
        <img src="/images/carrito-de-compras.png" alt="carrito de compras" />
        <div className={styles.textContent}>
          <h2>¡Hacé todas tus compras desde un solo lugar!</h2>
          <h3>Con rapidez y confianza</h3>
        </div>
      </div>
    </div>
  );
}

export default Inicio;
