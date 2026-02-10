import React from "react";

export default function AdminCalendario() {
  const registros = JSON.parse(localStorage.getItem("registros")) || [];

  return (
    <div className="p-6 bg-white rounded shadow max-w-2xl">
      <h2 className="text-2xl font-bold mb-4">Calendario por conductor</h2>

      {registros.length === 0 && <p>No hay registros.</p>}

      {registros.map((r) => (
        <div key={r.id} className="border p-3 rounded mb-3">
          <p><strong>Conductor:</strong> {r.conductor}</p>
          <p><strong>Fecha:</strong> {r.fecha}</p>
          <p><strong>Minutos:</strong> {r.minutos}</p>
        </div>
      ))}
    </div>
  );
}