import React, { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [nombre, setNombre] = useState("");
  const [rol, setRol] = useState("conductor");

  const handleLogin = (e) => {
    e.preventDefault();

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    let user = usuarios.find((u) => u.email === email);

    if (!user) {
      user = { nombre, email, rol };
      usuarios.push(user);
    } else {
      user.nombre = nombre;
      user.rol = rol; 
    }

    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    localStorage.setItem("user", JSON.stringify(user));

    if (user.rol === "admin") {
      window.location.href = "/admin";
    } else {
      window.location.href = "/conductor";
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Acceso</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="text"
            placeholder="Nombre"
            className="border p-2 rounded w-full"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <select
            className="border p-2 rounded w-full"
            value={rol}
            onChange={(e) => setRol(e.target.value)}
          >
            <option value="conductor">Conductor</option>
            <option value="admin">Administrador</option>
          </select>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}