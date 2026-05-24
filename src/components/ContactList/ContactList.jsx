import { Contact } from "../Contact/Contact.jsx";
export function ContactList({ contactos }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {contactos.map((cont) => (
        <Contact key={cont.id} {...cont} />
      ))}
    </div>
  );
}
