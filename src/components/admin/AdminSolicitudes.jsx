import React from "react";
import { localApi } from "@/api/localApi";

export default function AdminSolicitudes({ solicitudes }) {
  const aprobar = async (id) => {
    await localApi.solicitudes.approve(id);
    location.reload();
  };

  const rechazar = async (id) => {
    await localApi.solicitudes.reject(id);
    location.reload();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-xl font-semibold mb-4">Solicitudes Pendientes</h2>

      {solicitudes.length === 0 && (
        <p className="text-slate-500">No hay solicitudes pendientes.</p>
      )}

      {solicitudes.length > 0 && (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b">
              <th className="p-2">Conductor</th>
              <th className="p-2">Fecha</th>
              <th className="p-2">Minutos</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {solicitudes.map((s) => (
              <tr key={s.id} className="border-b">
                <td className="p-2">{s.conductor}</td>
                <td className="p-2">{s.fecha}</td>
                <td className="p-2">{s.minutos}</td>
                <td className="p-2 flex gap-2">
                  <button
                    onClick={() => aprobar(s.id)}
                    className="px-3 py-1 bg-green-600 text-white rounded-lg"
                  >
                    Aprobar
                  </button>
                  <button
                    onClick={() => rechazar(s.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded-lg"
                  >
                    Rechazar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}