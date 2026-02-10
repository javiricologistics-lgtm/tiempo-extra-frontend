import React from "react";

export default function AdminSolicitudes() {
  const solicitudes = JSON.parse(localStorage.getItem("solicitudes")) || [];

  const actualizar = (id, estado) => {
    const nuevas = solicitudes.map(s =>
      s.id === id ? { ...s, estado } : s
    );
    localStorage.setItem("solicitudes", JSON.stringify(nuevas));
    window.location.reload();
  };

  return (
    <div className="p-6 bg-white rounded shadow max-w-2xl">
      <h2 className="text-2xl font-bold mb-4">Solicitudes</h2>

      {solicitudes.length === 0 && <p>No hay solicitudes.</p>}

      {solicitudes.map((s) => (
        <div key={s.id} className="border p-3 rounded mb-3">
          <p><strong>Conductor:</strong> {s.conductor}</p>
          <p><strong>Minutos:</strong> {s.minutos}</p>
          <p><strong>Estado:</strong> {s.estado}</p>

          {s.estado === "pendiente" && (
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => actualizar(s.id, "aprobado")}
                className="px-3 py-1 bg-green-600 text-white rounded"
              >
                Aprobar
              </button>
              <button
                onClick={() => actualizar(s.id, "rechazado")}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Rechazar
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}