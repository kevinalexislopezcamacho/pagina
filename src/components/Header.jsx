import React from "react";
import "../styles/Header.css";

function Header({ onLogout, darkMode }) {
  return (
    <header
      className={`header ${darkMode ? "header-dark" : "header-light"}`}
    >
      <div className="logo">
        <img
          src="https://marketplace.canva.com/EAGRyoPedVQ/1/0/1600w/canva-logo-navidad-circular-negro-y-rojo-8ZG2n4Kmb_4.jpg"
          alt="Logo de la tienda"
        />
      </div>

      <nav className="nav">
        <ul>
          <li><a href="#">Inicio</a></li>
          <li><a href="#">Productos</a></li>
          <li><a href="#">Ofertas</a></li>
          <li><a href="#">Contacto</a></li>
        </ul>
      </nav>

      <div className="usuario">
        <span>Usuario</span>
        <img
          src="/images/200.png"
          alt="Foto de usuario"
          className="foto-usuario"
        />
        <button className="btn-logout" onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}

export default Header;
