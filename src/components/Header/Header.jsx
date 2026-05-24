import { useState } from "react";
import styles from "./Header.module.css";
import { Link } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <h1>MiCarrito</h1>

      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className={menuOpen ? styles.lineOpen : ""}></span>
        <span className={menuOpen ? styles.lineOpen : ""}></span>
        <span className={menuOpen ? styles.lineOpen : ""}></span>
      </button>

      <nav className={`${styles.nav} ${menuOpen ? styles.navVisible : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Inicio
        </Link>
        <Link to="/productos" onClick={() => setMenuOpen(false)}>
          Productos
        </Link>
        <Link to="/alta" onClick={() => setMenuOpen(false)}>
          Cargar producto
        </Link>
        <Link to="/contactos" onClick={() => setMenuOpen(false)}>
          Contactos
        </Link>
      </nav>
      <Link to="#" className={styles.btn} onClick={() => setMenuOpen(false)}>
        Ingresar
      </Link>
    </header>
  );
}

export default Header;
