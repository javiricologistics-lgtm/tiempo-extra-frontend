import React, { useState } from "react";

export default function Login() {
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const user = usuarios.find(
      u => u.nombre === nombre && u.password === password
    );

    if (!user) {
      alert("Usuario o contraseña incorrectos");
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));

    if (user.rol === "admin") {
      window.location.href = "/admin";
    } else {
      window.location.href = "/conductor";
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-2xl font-bold mb-4 text-center">Iniciar sesión</h2>

        <input
          type="text"
          placeholder="Nombre"
          className="border p-2 rounded w-full mb-3"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="border p-2 rounded w-full mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Entrar
        </button>
      </div>
    </div>
  );
}