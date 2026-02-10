import React, { useState } from "react";
import { localApi } from "@/api/localApi";

export default function AdminConductores({ conductores }) {
  const [email, setEmail] = useState("");

  const agregar = async () => {
    if (!email) return;
    await localApi.conductores.add(email);
    setEmail("");
    location.reload();
  };

  const eliminar = async (id) => {
    await localApi.conductores.remove(id);
    location.reload();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-xl font-semibold mb-4">Conductores</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="email"
          placeholder="Email del conductor"
          className="border p-2 rounded-lg flex-1"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          onClick={agregar}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Añadir
        </button>
      </div>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="p-2">Email</th>
            <th className="p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {conductores.map((c) => (
            <tr key={c.id} className="border-b">
              <td className="p-2">{c.email}</td>
              <td className="p-2">
                <button
                  onClick={() => eliminar(c.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded-lg"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}