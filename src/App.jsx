import "./App.css";
import Layout from "./components/layout/Layout";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import Productos from "./components/Productos/Productos";
import { FormularioContainer } from "./components/FormularioContainer/FormularioContainer";
import Inicio from "./components/Inicio/Inicio";
import { ContactListContainer } from "./components/ContactListContainer/ContactListContainer";
import { ProductDetailContainer } from "./components/ProductDetailContainer/ProductDetailContainer";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<ItemListContainer />} />
        <Route path="/alta" element={<FormularioContainer />} />
        <Route path="/contactos" element={<ContactListContainer />} />
        <Route path="/producto/:id" element={<ProductDetailContainer />} />
      </Route>
    </Routes>
    // <>
    //   <Layout>
    //     <h2>¡Bienvenidos a mi página!</h2>
    //     <p>Este es el contenido principal.</p>
    //     <ItemListContainer Mensaje="Nuestros productos destacados!" />
    //     <Productos Mensaje="Productos locales" />
    //     <FormularioContainer />
    //   </Layout>
    // </>
  );
}

export default App;
