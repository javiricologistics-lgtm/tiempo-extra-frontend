import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";

export default function AdminDashboard() {
  const [usuarios, setUsuarios] = useState([]);
  const [registros, setRegistros] = useState([]);
  const [solicitudes, setSolicitudes] = useState([]);
  const [editando, setEditando] = useState(null);

  useEffect(() => {
    setUsuarios(JSON.parse(localStorage.getItem("usuarios")) || []);
    setRegistros(JSON.parse(localStorage.getItem("registros")) || []);
    setSolicitudes(JSON.parse(localStorage.getItem("solicitudes")) || []);
  }, []);

  const minutosPorDia = {};
  registros.forEach(r => {
    const key = `${r.conductor}-${r.fecha}`;
    minutosPorDia[key] = (minutosPorDia[key] || 0) + r.minutos;
  });

  const aprobarAutomatico = () => {
    const nuevasSolicitudes = solicitudes.map(s => {
      const key = `${s.conductor}-${s.fecha}`;
      const disponibles = minutosPorDia[key] || 0;

      if (s.estado === "pendiente" && disponibles >= s.minutos) {
        minutosPorDia[key] -= s.minutos;
        return { ...s, estado: "aprobada" };
      }

      return s;
    });

    localStorage.setItem("solicitudes", JSON.stringify(nuevasSolicitudes));
    setSolicitudes(nuevasSolicitudes);
  };

  const borrarSolicitud = (id) => {
    const nuevas = solicitudes.filter(s => s.id !== id);
    localStorage.setItem("solicitudes", JSON.stringify(nuevas));
    setSolicitudes(nuevas);
  };

  const borrarRegistro = (id) => {
    const nuevos = registros.filter(r => r.id !== id);
    localStorage.setItem("registros", JSON.stringify(nuevos));
    setRegistros(nuevos);
  };

  const guardarEdicion = () => {
    if (editando.tipo === "registro") {
      const nuevos = registros.map(r =>
        r.id === editando.id ? { ...r, minutos: Number(editando.minutos) } : r
      );
      localStorage.setItem("registros", JSON.stringify(nuevos));
      setRegistros(nuevos);
    }

    if (editando.tipo === "solicitud") {
      const nuevas = solicitudes.map(s =>
        s.id === editando.id ? { ...s, minutos: Number(editando.minutos) } : s
      );
      localStorage.setItem("solicitudes", JSON.stringify(nuevas));
      setSolicitudes(nuevas);
    }

    setEditando(null);
  };

  const exportarExcel = () => {
    const libro = XLSX.utils.book_new();

    usuarios.forEach(u => {
      if (u.rol !== "conductor") return;

      const registrosConductor = registros.filter(r => r.conductor === u.nombre);
      const solicitudesConductor = solicitudes.filter(s => s.conductor === u.nombre);

      const hoja = [
        ["Registros"],
        ["Fecha", "Minutos"],
        ...registrosConductor.map(r => [r.fecha, r.minutos]),
        [],
        ["Solicitudes"],
        ["Fecha", "Minutos", "Estado"],
        ...solicitudesConductor.map(s => [s.fecha, s.minutos, s.estado])
      ];

      const ws = XLSX.utils.aoa_to_sheet(hoja);
      XLSX.utils.book_append_sheet(libro, ws, u.nombre);
    });

    XLSX.writeFile(libro, "datos_conductores.xlsx");
  };

  return (
    <div className="space-y-6">

      <div className="flex gap-4">
        <button
          onClick={aprobarAutomatico}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Aprobar automáticamente
        </button>

        <button
          onClick={exportarExcel}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Exportar a Excel
        </button>
      </div>

      {/* ===================== GRÁFICA DE BARRAS ===================== */}
      <div className="p-6 bg-white rounded shadow">
        <h3 className="text-xl font-bold mb-4">Gráfica de minutos por día</h3>

        {usuarios
          .filter(u => u.rol === "conductor")
          .map(conductor => {
            const registrosConductor = registros
              .filter(r => r.conductor === conductor.nombre)
              .sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

            return (
              <div key={conductor.id} className="mb-8">
                <h4 className="text-lg font-semibold mb-2">{conductor.nombre}</h4>

                <div className="flex gap-3 items-end h-48 bg-gray-50 p-3 rounded">

                  {registrosConductor.map(r => {
                    let color = "bg-gray-300";
                    if (r.minutos === 0) color = "bg-red-400";
                    else if (r.minutos > 0 && r.minutos < 60) color = "bg-yellow-300";
                    else if (r.minutos >= 60) color = "bg-green-400";

                    return (
                      <div key={r.id} className="flex flex-col items-center">
                        <span className="text-sm font-bold mb-1">{r.minutos}</span>

                        <div
                          className={`${color} w-8 rounded`}
                          style={{ height: `${Math.min(r.minutos, 150)}px` }}
                        ></div>

                        <span className="text-xs mt-1">{r.fecha}</span>
                      </div>
                    );
                  })}

                </div>
              </div>
            );
          })}
      </div>

      {/* ===================== GRÁFICA DE TARTA ===================== */}
      <div className="p-6 bg-white rounded shadow">
        <h3 className="text-xl font-bold mb-4">Distribución total de minutos</h3>

        <div className="flex gap-10 flex-wrap">

          {usuarios
            .filter(u => u.rol === "conductor")
            .map(conductor => {
              const total = registros
                .filter(r => r.conductor === conductor.nombre)
                .reduce((acc, r) => acc + r.minutos, 0);

              const totalGlobal = registros.reduce((a, r) => a + r.minutos, 0);
              const porcentaje = totalGlobal === 0 ? 0 : (total / totalGlobal) * 100;

              return (
                <div key={conductor.id} className="flex flex-col items-center">
                  <div
                    className="rounded-full"
                    style={{
                      width: "120px",
                      height: "120px",
                      background: `conic-gradient(
                        #4ade80 ${porcentaje}%,
                        #d1d5db ${porcentaje}%
                      )`
                    }}
                  ></div>

                  <p className="mt-2 font-semibold">{conductor.nombre}</p>
                  <p className="text-sm text-gray-600">{total} min</p>
                </div>
              );
            })}

        </div>
      </div>

      {/* ===================== TABLAS ===================== */}
      {usuarios
        .filter(u => u.rol === "conductor")
        .map(conductor => (
          <div key={conductor.id} className="p-4 bg-white rounded shadow">
            <h2 className="text-xl font-bold mb-3">{conductor.nombre}</h2>

            {/* Solicitudes */}
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 border">Fecha</th>
                  <th className="p-2 border">Solicitado</th>
                  <th className="p-2 border">Estado</th>
                  <th className="p-2 border">Disponibles</th>
                  <th className="p-2 border">Editar</th>
                  <th className="p-2 border">Borrar</th>
                </tr>
              </thead>

              <tbody>
                {solicitudes
                  .filter(s => s.conductor === conductor.nombre)
                  .map(s => {
                    const key = `${s.conductor}-${s.fecha}`;
                    const disponibles = minutosPorDia[key] || 0;

                    return (
                      <tr key={s.id}>
                        <td className="p-2 border">{s.fecha}</td>
                        <td className="p-2 border">{s.minutos}</td>
                        <td className="p-2 border">{s.estado}</td>
                        <td className="p-2 border">{disponibles}</td>

                        <td className="p-2 border">
                          <button
                            className="px-2 py-1 bg-yellow-400 rounded"
                            onClick={() =>
                              setEditando({
                                tipo: "solicitud",
                                id: s.id,
                                minutos: s.minutos
                              })
                            }
                          >
                            Editar
                          </button>
                        </td>

                        <td className="p-2 border">
                          <button
                            className="px-2 py-1 bg-red-500 text-white rounded"
                            onClick={() => borrarSolicitud(s.id)}
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>

            {/* Registros */}
            <h3 className="text-lg font-bold mt-4">Registros</h3>

            <table className="w-full border mt-2">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 border">Fecha</th>
                  <th className="p-2 border">Minutos</th>
                  <th className="p-2 border">Editar</th>
                  <th className="p-2 border">Borrar</th>
                </tr>
              </thead>

              <tbody>
                {registros
                  .filter(r => r.conductor === conductor.nombre)
                  .map(r => (
                    <tr key={r.id}>
                      <td className="p-2 border">{r.fecha}</td>
                      <td className="p-2 border">{r.minutos}</td>

                      <td className="p-2 border">
                        <button
                          className="px-2 py-1 bg-yellow-400 rounded"
                          onClick={() =>
                            setEditando({
                              tipo: "registro",
                              id: r.id,
                              minutos: r.minutos
                            })
                          }
                        >
                          Editar
                        </button>
                      </td>

                      <td className="p-2 border">
                        <button
                          className="px-2 py-1 bg-red-500 text-white rounded"
                          onClick={() => borrarRegistro(r.id)}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        ))}

      {/* ===================== MODAL EDICIÓN ===================== */}
      {editando && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow w-80">
            <h3 className="text-xl font-bold mb-3">Editar minutos</h3>

            <input
              type="number"
              className="border p-2 rounded w-full mb-4"
              value={editando.minutos}
              onChange={(e) =>
                setEditando({ ...editando, minutos: e.target.value })
              }
            />

            <button
              onClick={guardarEdicion}
              className="w-full bg-green-600 text-white py-2 rounded mb-2"
            >
              Guardar
            </button>

            <button
              onClick={() => setEditando(null)}
              className="w-full bg-gray-400 text-white py-2 rounded"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}