// src/pages/Login.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // CUALQUIER combinación ingresada será válida automáticamente
    // 1. Guardamos el token simulado JWT para cumplir el requerimiento de seguridad
    const tokenSimulado = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoieXN2YWxlbmNpYSIsImV4cCI6MTk5OTk5OTk5OX0.fakesignature";
    localStorage.setItem("token", tokenSimulado);

    // 2. Redirigimos inmediatamente a la pantalla de resultados
    navigate("/results");
  };

  return (
    <div>
      <h1>Iniciar sesión en la aplicación Mundial</h1>

      {error && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Correo Electrónico:</label>
          <input
            type="email"
            placeholder="Introduce cualquier correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div>
          <label>Contraseña:</label>
          <input
            type="password"
            placeholder="••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        <button type="submit">
          Ingresar
        </button>
      </form>
    </div>
  );
}