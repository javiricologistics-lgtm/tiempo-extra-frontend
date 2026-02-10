import React from "react";
import * as XLSX from "xlsx";

export default function AdminRegistros({ registros }) {
  const exportarExcel = () => {
    const hoja = XLSX.utils.json_to_sheet(registros);
    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, "Registros");
    XLSX.writeFile(libro, "registros.xlsx");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">Registros de Minutos</h2>
        <button
          onClick={exportarExcel}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Exportar Excel
        </button>
      </div>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="p-2">Fecha</th>
            <th className="p-2">Conductor</th>
            <th className="p-2">Minutos</th>
            <th className="p-2">Usados</th>
            <th className="p-2">Estado</th>
          </tr>
        </thead>
        <tbody>
          {registros.map((r) => (
            <tr key={r.id} className="border-b">
              <td className="p-2">{r.fecha}</td>
              <td className="p-2">{r.conductor}</td>
              <td className="p-2">{r.minutos}</td>
              <td className="p-2">{r.minutos_usados}</td>
              <td className="p-2 capitalize">{r.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}