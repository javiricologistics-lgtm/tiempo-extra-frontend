import React from "react";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const registros = JSON.parse(localStorage.getItem("registros")) || [];

  const misRegistros = registros
    .filter(r => r.conductor === user.nombre)
    .sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

  const dias = {};
  misRegistros.forEach(r => {
    dias[r.fecha] = (dias[r.fecha] || 0) + r.minutos;
  });

  const labels = Object.keys(dias);
  const valores = Object.values(dias);

  return (
    <div className="space-y-6">

      <div className="p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Bienvenido, {user.nombre}</h2>
        <p className="text-gray-700">Resumen de tu actividad reciente.</p>
      </div>

      <div className="p-6 bg-white rounded shadow">
        <h3 className="text-xl font-bold mb-4">Minutos por día</h3>

        <div className="flex gap-3 items-end h-48">

          {labels.map((fecha, i) => {
            const minutos = valores[i];

            let color = "bg-gray-300";
            if (minutos === 0) color = "bg-red-400";
            else if (minutos > 0 && minutos < 60) color = "bg-yellow-300";
            else if (minutos >= 60) color = "bg-green-400";

            return (
              <div key={fecha} className="flex flex-col items-center">

                <span className="text-sm font-bold mb-1">{minutos}</span>

                <div
                  className={`${color} w-8 rounded transition-all`}
                  style={{ height: `${Math.min(minutos, 150)}px` }}
                ></div>

                <span className="text-xs mt-1">{fecha}</span>
              </div>
            );
          })}

        </div>
      </div>

      <div className="p-6 bg-white rounded shadow">
        <h3 className="text-xl font-bold mb-4">Últimos registros</h3>

        {misRegistros.length === 0 && <p>No tienes registros recientes.</p>}

        {misRegistros
          .slice(-5)
          .reverse()
          .map(r => (
            <div key={r.id} className="border p-2 rounded mb-2">
              <p><strong>Fecha:</strong> {r.fecha}</p>
              <p><strong>Minutos:</strong> {r.minutos}</p>
            </div>
          ))}
      </div>

    </div>
  );
}