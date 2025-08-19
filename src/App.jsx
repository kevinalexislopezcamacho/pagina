import { useState, useEffect } from "react";
import Header from "./components/Header";
import Cuerpo from "./components/Cuerpo";
import Footer from "./components/Footer";
import Login from "./components/Login";
import FormularioNavidad from "./components/FormularioNavidad";
import "./App.css";

function App() {
  const [sessionActive, setSessionActive] = useState(false);
  const [user, setUser] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  // Al iniciar, cargamos sesión del localStorage
  useEffect(() => {
    const ses = localStorage.getItem("Sesion") === "Activa";
    const usu = JSON.parse(localStorage.getItem("Usuario") || "null");
    setSessionActive(ses);
    setUser(usu);
  }, []);

  const handleLoginSucces = () => {
    setSessionActive(true);
    setUser(JSON.parse(localStorage.getItem("Usuario") || "null"));
  };

  const handleLogout = () => {
    setSessionActive(false);
    localStorage.removeItem("Sesion");
    setUser(null);
  };

  // Si no hay sesión, mostramos el Login
  if (!sessionActive) {
    return <Login onLogin={handleLoginSucces} />;
  }

  // Si hay sesión, mostramos la tienda con botón o formulario
  return (
    <>
      <Header user={user} onLogout={handleLogout} />
      <Cuerpo />

      <div className="formulario-toggle">
        {!mostrarFormulario ? (
          <button 
            className="btn-navidad" 
            onClick={() => setMostrarFormulario(true)}
          >
            Ir al Formulario
          </button>
        ) : (
          <FormularioNavidad />
        )}
      </div>

      <Footer />
    </>
  );
}

export default App;
