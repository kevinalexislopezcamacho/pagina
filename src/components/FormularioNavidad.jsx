import { useState } from "react";
import "../styles/Formulario.css";

export default function FormularioNavidad() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [numero, setNumero] = useState("");
  const [decoracion, setDecoracion] = useState("");
  const [regalo, setRegalo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Nombre: ${nombre}\nCorreo: ${correo}\nNúmero: ${numero}\nTipo de decoración: ${decoracion}\nRegalo deseado: ${regalo}`
    );

    // Resetear los campos
    setNombre("");
    setCorreo("");
    setNumero("");
    setDecoracion("");
    setRegalo("");
  };

  return (
    <div className="formulario-container">
      <h2>Formulario de Navidad</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Nombre:
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </label>

        <label>
          Correo:
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />
        </label>

        <label>
          Número:
          <input
            type="tel"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            required
          />
        </label>

        <label>
          Tipo de decoración:
          <select
            value={decoracion}
            onChange={(e) => setDecoracion(e.target.value)}
            required
          >
            <option value="">-- Selecciona una opción --</option>
            <option value="pareja">Pareja</option>
            <option value="individual">Individual</option>
            <option value="soporte">Soporte</option>
            <option value="felpa">Felpa</option>
          </select>
        </label>

        <label>
          Fecha : 
          <input
            type="text"
            value={regalo}
            onChange={(e) => setRegalo(e.target.value)}
            required
          />
        </label>

        <button type="submit" className="btn-enviar">
          Enviar
        </button>
      </form>
    </div>
  );
}
