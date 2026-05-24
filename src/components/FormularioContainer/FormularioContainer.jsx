import React, { useState } from "react";
import { FormularioProducto } from "../../components/FormularioProducto/FormularioProducto";
export function FormularioContainer() {
  const [datosForm, setDatosForm] = useState({
    nombre: "",
    precio: "",
    stock: "",
  });
  const [imagenFile, setImagenFile] = useState(null);
  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm({
      ...datosForm,
      [name]: value,
    });
  };
  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    if (!imagenFile) {
      alert("Por favor, selecciona una imágen para el producto.");
      return;
    }

    const apiKey = "1433156e8637d6223701bc38d1dcac37";
    const formData = new FormData();
    formData.append("image", imagenFile);

    try {
      console.log("Subiendo imágen a Imgbb...");
      const respuestaImgbb = await fetch(
        `https://api.imgbb.com/1/upload?key=${apiKey}`,
        {
          method: "POST",
          body: formData,
        },
      );

      const datosImgbb = await respuestaImgbb.json();

      if (datosImgbb.success) {
        console.log("Imágen subida con éxito. URL: ", datosImgbb.data.url);

        const productoCompleto = {
          ...datosForm,
          urlImagen: datosImgbb.data.url,
        };

        console.log(
          "Enviando los siguientes datos COMPLETOS a la API: ",
          productoCompleto,
        );
      } else {
        throw new Error("La subida de la imágen a Imgbb falló.");
      }
    } catch (error) {
      console.error("Error en el proceso de envío: ", error);
      alert("Hubo un error al subir la imágen. Por favor, intentá de nuevo.");
    }
  };
  const manejarCambioImagen = (evento) => {
    setImagenFile(evento.target.files[0]);
  };
  return (
    <FormularioProducto
      datosForm={datosForm}
      manejarCambio={manejarCambio}
      manejarEnvio={manejarEnvio}
      manejarCambioImagen={manejarCambioImagen}
    />
  );
}
