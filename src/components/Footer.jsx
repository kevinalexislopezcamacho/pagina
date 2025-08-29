import React from "react";
import "../styles/Footer.css";

function Footer({ darkMode }) {
  return (
    <footer
      className={`footer ${darkMode ? "footer-dark" : "footer-light"}`}
    >
      <div className="footer-info">
        <p>© 2025 Mi Tienda. Todos los derechos reservados.</p>
        <p>Desarrollado por <strong>Kevin López</strong></p>
        <p>Ubicación: 🇨🇴 Colombia</p>
        <p>Contacto: tiendanavidad@gmail.com | Tel: +57 321 858 4512</p>
      </div>
    </footer>
  );
}

export default Footer;
