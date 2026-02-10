import React, { useState, useEffect } from "react";

export default function RegistroConductores() {
  const [nombre, setNombre] = useState("");
  const [lista, setLista] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("conductores")) || [];
    setLista(data);
  }, []);

  const registrar = () => {
    if (!nombre.trim()) {
      alert("Introduce un nombre válido");
      return;
    }

    const nuevos = [...lista, { id: Date.now(), nombre }];
    localStorage.setItem("conductores", JSON.stringify(nuevos));
    setLista(nuevos);
    setNombre("");
  };

  const eliminar = (id) => {
    const nuevos = lista.filter((c) => c.id !== id);
    localStorage.setItem("conductores", JSON.stringify(nuevos));
    setLista(nuevos);
  };

  return (
    <div className="p-6 bg-white rounded shadow max-w-xl">
      <h2 className="text-2xl font-bold mb-4">Registro de Conductores</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="border p-2 rounded w-full"
          placeholder="Nombre del conductor"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button
          onClick={registrar}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Añadir
        </button>
      </div>

      <h3 className="text-xl font-semibold mb-2">Conductores registrados</h3>

      {lista.length === 0 && <p>No hay conductores registrados.</p>}

      {lista.map((c) => (
        <div
          key={c.id}
          className="flex justify-between items-center border p-2 rounded mb-2"
        >
          <span>{c.nombre}</span>
          <button
            onClick={() => eliminar(c.id)}
            className="px-3 py-1 bg-red-500 text-white rounded"
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}