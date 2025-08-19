import { useState } from "react";

export default function Login({ onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [registrando, setRegistrando] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Registrar usuario nuevo
    if (registrando) {
      localStorage.setItem("usuario", JSON.stringify({ usuario, clave }));
      setMensaje("Usuario registrado. Ya puede iniciar sesión");
      setRegistrando(false);
      setClave("");
      return;
    }
    // Intento de login
    const datos = JSON.parse(localStorage.getItem("usuario") || "null");
    if (datos && datos.usuario === usuario && datos.clave === clave) {
      localStorage.setItem("Sesión", "activa");
      setMensaje("Bienvenido al sitio web " + usuario);
      onLogin?.();
    } else {
      setMensaje("Usuario o contraseña incorrecta");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #f8f8f8ff, #ee0909ff)",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "2rem",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          width: "350px",
          textAlign: "center",
        }}
      >
        <h1 style={{ marginBottom: "1.5rem", color: "#333" }}>
          {registrando ? "Registro" : "Inicio sesión"}
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "12px",
              margin: "0.5rem 0",
              border: "1px solid #ddd",
              borderRadius: "8px",
              fontSize: "1rem",
            }}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "12px",
              margin: "0.5rem 0",
              border: "1px solid #ddd",
              borderRadius: "8px",
              fontSize: "1rem",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "1rem",
              border: "none",
              borderRadius: "8px",
              background: "#bd1616ff",
              color: "white",
              fontSize: "1rem",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {registrando ? "Registrar" : "Ingresar"}
          </button>
        </form>

        <button
          onClick={() => {
            setRegistrando(!registrando);
            setMensaje("");
          }}
          style={{
            marginTop: "10px",
            background: "none",
            border: "none",
            color: "#000000ff",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {registrando ? "Ya está registrado" : "Crear nueva cuenta"}
        </button>

        {mensaje && (
          <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#333" }}>
            {mensaje}
          </p>
        )}
      </div>
    </div>
  );
}
