import React, { useState } from "react";

export default function CalendarDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [registros, setRegistros] = useState(
    JSON.parse(localStorage.getItem("registros")) || []
  );

  const misRegistros = registros.filter(r => r.conductor === user.nombre);

  const [mes, setMes] = useState(new Date().getMonth());
  const [anio, setAnio] = useState(new Date().getFullYear());
  const [diaSeleccionado, setDiaSeleccionado] = useState(null);
  const [cantidadSolicitar, setCantidadSolicitar] = useState("");

  const diasMes = new Date(anio, mes + 1, 0).getDate();
  const primerDia = new Date(anio, mes, 1).getDay();

  const dias = [];
  for (let i = 0; i < primerDia; i++) dias.push(null);
  for (let d = 1; d <= diasMes; d++) dias.push(d);

  const minutosPorDia = {};
  misRegistros.forEach(r => {
    minutosPorDia[r.fecha] = (minutosPorDia[r.fecha] || 0) + r.minutos;
  });

  const cambiarMes = (delta) => {
    let nuevoMes = mes + delta;
    let nuevoAnio = anio;

    if (nuevoMes < 0) {
      nuevoMes = 11;
      nuevoAnio--;
    }
    if (nuevoMes > 11) {
      nuevoMes = 0;
      nuevoAnio++;
    }

    setMes(nuevoMes);
    setAnio(nuevoAnio);
    setDiaSeleccionado(null);
  };

  const seleccionarDia = (d) => {
    if (!d) return;

    const fecha = `${anio}-${String(mes + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const minutos = minutosPorDia[fecha] || 0;

    setDiaSeleccionado({ fecha, minutos, dia: d });
    setCantidadSolicitar("");
  };

  const colorDia = (minutos) => {
    if (minutos === 0) return "bg-red-200 border-red-500";
    if (minutos > 0 && minutos < 60) return "bg-yellow-200 border-yellow-500";
    if (minutos >= 60) return "bg-green-200 border-green-600";
    return "bg-gray-100";
  };

  const solicitar = () => {
    if (!cantidadSolicitar || cantidadSolicitar <= 0) {
      alert("Introduce una cantidad válida");
      return;
    }

    const disponibles = diaSeleccionado.minutos;
    const solicitarNum = Number(cantidadSolicitar);

    if (solicitarNum > disponibles) {
      alert("No puedes solicitar más minutos de los disponibles");
      return;
    }

    const solicitudes = JSON.parse(localStorage.getItem("solicitudes")) || [];

    const nueva = {
      id: Date.now(),
      conductor: user.nombre,
      fecha: diaSeleccionado.fecha,
      minutos: solicitarNum,
      estado: "pendiente"
    };

    localStorage.setItem("solicitudes", JSON.stringify([...solicitudes, nueva]));

    const nuevosRegistros = registros.map(r => {
      if (r.conductor === user.nombre && r.fecha === diaSeleccionado.fecha) {
        return { ...r, minutos: r.minutos - solicitarNum };
      }
      return r;
    });

    localStorage.setItem("registros", JSON.stringify(nuevosRegistros));
    setRegistros(nuevosRegistros);

    const nuevosMinutos = disponibles - solicitarNum;
    setDiaSeleccionado({ ...diaSeleccionado, minutos: nuevosMinutos });

    alert("Solicitud enviada");
  };

  return (
    <div className="p-6 bg-white rounded shadow max-w-2xl">
      <h2 className="text-2xl font-bold mb-4">Calendario</h2>

      <div className="flex justify-between mb-4">
        <button onClick={() => cambiarMes(-1)} className="px-3 py-1 bg-gray-200 rounded">◀</button>
        <h3 className="text-xl font-bold">
          {new Date(anio, mes).toLocaleString("es-ES", { month: "long", year: "numeric" })}
        </h3>
        <button onClick={() => cambiarMes(1)} className="px-3 py-1 bg-gray-200 rounded">▶</button>
      </div>

      <div className="grid grid-cols-7 gap-2 text-center font-semibold mb-2">
        <div>L</div><div>M</div><div>X</div><div>J</div><div>V</div><div>S</div><div>D</div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {dias.map((d, i) => {
          if (!d) return <div key={i}></div>;

          const fecha = `${anio}-${String(mes + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
          const minutos = minutosPorDia[fecha] || 0;

          const esSeleccionado = diaSeleccionado?.dia === d;

          return (
            <div
              key={i}
              onClick={() => seleccionarDia(d)}
              className={`p-2 rounded border text-center cursor-pointer transition-all
                ${colorDia(minutos)}
                ${esSeleccionado ? "ring-2 ring-blue-600 shadow-lg scale-105" : ""}
              `}
            >
              <div className="font-bold">{d}</div>
              {minutos > 0 && <div className="text-xs">{minutos} min</div>}
            </div>
          );
        })}
      </div>

      {diaSeleccionado && (
        <div className="mt-6 p-4 border rounded bg-gray-50">
          <h3 className="text-xl font-bold mb-2">Día seleccionado</h3>
          <p><strong>Fecha:</strong> {diaSeleccionado.fecha}</p>
          <p><strong>Minutos disponibles:</strong> {diaSeleccionado.minutos}</p>

          {diaSeleccionado.minutos > 0 && (
            <>
              <input
                type="number"
                className="border p-2 rounded w-full mt-3"
                placeholder="Minutos a solicitar"
                value={cantidadSolicitar}
                onChange={(e) => setCantidadSolicitar(e.target.value)}
              />

              <button
                onClick={solicitar}
                className="mt-3 px-4 py-2 bg-blue-600 text-white rounded"
              >
                Solicitar
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}