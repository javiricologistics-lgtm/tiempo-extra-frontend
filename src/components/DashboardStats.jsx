import React from "react";

export default function DashboardStats({ registros }) {
  const totalMinutos = registros.reduce((acc, r) => acc + r.minutos, 0);
  const totalUsados = registros.reduce((acc, r) => acc + r.minutos_usados, 0);
  const totalDisponibles = totalMinutos - totalUsados;

  const porcentaje = totalMinutos > 0
    ? Math.round((totalUsados / totalMinutos) * 100)
    : 0;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-xl font-semibold mb-4">Resumen</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-blue-50 rounded-lg border">
          <p className="text-sm text-slate-600">Total acumulado</p>
          <p className="text-2xl font-bold text-blue-700">{totalMinutos} min</p>
        </div>

        <div className="p-4 bg-green-50 rounded-lg border">
          <p className="text-sm text-slate-600">Disponibles</p>
          <p className="text-2xl font-bold text-green-700">{totalDisponibles} min</p>
        </div>

        <div className="p-4 bg-red-50 rounded-lg border">
          <p className="text-sm text-slate-600">Disfrutados</p>
          <p className="text-2xl font-bold text-red-700">{totalUsados} min</p>
        </div>
      </div>

      <div>
        <p className="text-sm text-slate-600 mb-2">Progreso de disfrute</p>

        <div className="w-full bg-slate-200 h-4 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all"
            style={{ width: `${porcentaje}%` }}
          ></div>
        </div>

        <p className="text-right text-sm text-slate-500 mt-1">
          {porcentaje}% disfrutado
        </p>
      </div>
    </div>
  );
}