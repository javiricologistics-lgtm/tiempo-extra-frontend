import React, { useState } from "react";

export default function RegistrarMinutos() {
  const [minutos, setMinutos] = useState("");
  const [fecha, setFecha] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));

  const registrar = () => {
    if (!minutos || minutos <= 0 || !fecha) {
      alert("Introduce fecha y minutos válidos");
      return;
    }

    const registros = JSON.parse(localStorage.getItem("registros")) || [];

    const yaExiste = registros.find(
      r => r.conductor === user.nombre && r.fecha === fecha
    );

    if (yaExiste) {
      alert("Solo puedes registrar una vez por día");
      return;
    }

    const nuevo = {
      id: Date.now(),
      conductor: user.nombre,
      minutos: Number(minutos),
      fecha
    };

    const nuevos = [...registros, nuevo];

    localStorage.setItem("registros", JSON.stringify(nuevos));
    setMinutos("");
    setFecha("");

    alert("Minutos registrados correctamente");
  };

  return (
    <div className="p-6 bg-white rounded shadow max-w-md">
      <h2 className="text-2xl font-bold mb-4">Registrar minutos</h2>

      <input
        type="date"
        className="border p-2 rounded w-full mb-4"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
      />

      <input
        type="number"
        className="border p-2 rounded w-full mb-4"
        placeholder="Minutos"
        value={minutos}
        onChange={(e) => setMinutos(e.target.value)}
      />

      <button
        onClick={registrar}
        className="w-full bg-blue-600 text-white py-2 rounded"
      >
        Registrar
      </button>
    </div>
  );
}