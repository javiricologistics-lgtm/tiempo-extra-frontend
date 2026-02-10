import React, { useState, useEffect } from "react";

export default function GestionUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState("conductor");

  useEffect(() => {
    const cargar = () => {
      const data = JSON.parse(localStorage.getItem("usuarios")) || [];
      setUsuarios(data);
    };

    cargar();

    window.addEventListener("storage", cargar);
    return () => window.removeEventListener("storage", cargar);
  }, []);

  const crearUsuario = () => {
    if (!nombre.trim() || !password.trim()) {
      alert("Introduce nombre y contraseña");
      return;
    }

    const nuevoUsuario = {
      id: String(Date.now()),
      nombre,
      password,
      rol
    };

    const nuevos = [...usuarios, nuevoUsuario];

    localStorage.setItem("usuarios", JSON.stringify(nuevos));
    setUsuarios(nuevos);

    setNombre("");
    setPassword("");
  };

  const eliminar = (id) => {
    const nuevos = usuarios.filter(u => String(u.id) !== String(id));
    localStorage.setItem("usuarios", JSON.stringify(nuevos));
    setUsuarios(nuevos);
  };

  return (
    <div className="p-6 bg-white rounded shadow max-w-xl">
      <h2 className="text-2xl font-bold mb-4">Gestión de usuarios</h2>

      <div className="flex flex-col gap-2 mb-4">

        <input
          type="text"
          className="border p-2 rounded w-full"
          placeholder="Nombre del usuario"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="password"
          className="border p-2 rounded w-full"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={rol}
          onChange={(e) => setRol(e.target.value)}
        >
          <option value="conductor">Conductor</option>
          <option value="admin">Administrador</option>
        </select>

        <button
          onClick={crearUsuario}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Crear usuario
        </button>
      </div>

      <h3 className="text-xl font-semibold mb-2">Usuarios registrados</h3>

      {usuarios.length === 0 && <p>No hay usuarios registrados.</p>}

      {usuarios.map((u) => (
        <div
          key={u.id}
          className="flex justify-between items-center border p-2 rounded mb-2"
        >
          <span>{u.nombre} — <strong>{u.rol}</strong></span>

          <button
            onClick={() => eliminar(u.id)}
            className="px-3 py-1 bg-red-500 text-white rounded"
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}