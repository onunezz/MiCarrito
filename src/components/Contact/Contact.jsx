import { useState } from "react";
import styles from "./Contact.module.css";
export function Contact({ nombre, email, imagen }) {
  return (
    <div className={styles.contact}>
      <img src={imagen} alt={nombre} />
      <div className={styles.info}>
        <h3>{nombre}</h3>
        <p>Email: {email}</p>
      </div>

      <div className={styles.acciones}>
        <button className={styles.btnContacto}>Hablar</button>
      </div>
    </div>
  );
}
