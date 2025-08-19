import React from "react";
import "../styles/Tarjetitas.css";

function Tarjetitas({ img, titulo, precio, descripcion }) {
  return (
    <div className="tarjeta">
      <img src={img} alt={titulo} />
      <h3>{titulo}</h3>
      <p>{precio}</p>
      <p>{descripcion}</p>
      <button>Comprar</button>
    </div>
  );
}

export default Tarjetitas;
