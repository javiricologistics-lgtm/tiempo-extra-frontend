import React from "react";

export default function AdminConductores() {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const conductores = usuarios.filter(u => u.rol === "conductor");

  return (
    <div className="p-6 bg-white rounded shadow max-w-xl">
      <h2 className="text-2xl font-bold mb-4">Conductores</h2>

      {conductores.length === 0 && <p>No hay conductores registrados.</p>}

      {conductores.map((c) => (
        <div key={c.id} className="border p-2 rounded mb-2">
          <p><strong>Nombre:</strong> {c.nombre}</p>
          <p><strong>ID:</strong> {c.id}</p>
        </div>
      ))}
    </div>
  );
}