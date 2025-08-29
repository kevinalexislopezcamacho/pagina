import { useState, useEffect } from "react";
import Header from "./components/Header";
import Cuerpo from "./components/Cuerpo";
import Footer from "./components/Footer";
import Login from "./components/Login";
import FormularioNavidad from "./components/FormularioNavidad";
import Todo from "./components/Todo";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [sessionActive, setSessionActive] = useState(false);
  const [user, setUser] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [logoutMsg, setLogoutMsg] = useState("");

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const sesion = JSON.parse(localStorage.getItem("Sesion") || "null");
    if (sesion) {
      setSessionActive(true);
      setUser(sesion);
    }
  }, []);

  const handleLoginSucces = (sesion) => {
    setSessionActive(true);
    setUser(sesion);
    setLogoutMsg("");
  };

  const handleLogout = () => {
    setSessionActive(false);
    localStorage.removeItem("Sesion");
    setUser(null);
    setLogoutMsg("Sesión cerrada correctamente ");
  };

  if (!sessionActive) {
    return <Login onLogin={handleLoginSucces} logoutMsg={logoutMsg} />;
  }

  return (
    <>
      <Header user={user} onLogout={handleLogout} darkMode={darkMode} />

      <div className="theme-toggle">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "🌙 Modo Oscuro" : "☀️ Modo Claro"}
        </button>
      </div>

      <Dashboard user={user} />

      <Cuerpo />
      <Todo user={user} />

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
