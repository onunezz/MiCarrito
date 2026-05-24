import { useState, useEffect } from "react";
import { ContactList } from "../ContactList/ContactList.jsx";
import styles from "./ContactListContainer.module.css";
import data from "../../data/contactos.json";

const traerContactos = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, 500);
  });
};

export function ContactListContainer() {
  const [contactos, setContactos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    traerContactos()
      .then((res) => {
        setContactos(res);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className={styles.subtitulo}>Cargando contactos...</h2>;
  }

  return (
    <div>
      <h1>Contactos de la empresa</h1>
      <div className={styles.contactos}>
        <ContactList contactos={contactos} />
      </div>
    </div>
  );
}
