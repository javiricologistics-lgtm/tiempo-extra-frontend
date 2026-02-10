import React, { useState } from "react";
import { localApi } from "@/api/localApi";

export default function AdminNuevoRegistro({ conductores, onCreated }) {
  const [fecha, setFecha] = useState("");
  const [minutos, setMinutos] = useState("");
  const [conductor, setConductor] = useState("");

  const crear = async () => {
    if (!fecha || !minutos || !conductor) return;

    await localApi.registros.add({
      fecha,
      minutos: Number(minutos),
      conductor
    });

    onCreated();
    setFecha("");
    setMinutos("");
    setConductor("");
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border mb-6">
      <h3 className="text-lg font-semibold mb-3">Registrar Minutos Extra</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input
          type="date"
          className="border p-2 rounded-lg"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />

        <input
          type="number"
          placeholder="Minutos"
          className="border p-2 rounded-lg"
          value={minutos}
          onChange={(e) => setMinutos(e.target.value)}
        />

        <select
          className="border p-2 rounded-lg"
          value={conductor}
          onChange={(e) => setConductor(e.target.value)}
        >
          <option value="">Seleccionar conductor</option>
          {conductores.map((c) => (
            <option key={c.id} value={c.email}>
              {c.email}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={crear}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Guardar
      </button>
    </div>
  );
}