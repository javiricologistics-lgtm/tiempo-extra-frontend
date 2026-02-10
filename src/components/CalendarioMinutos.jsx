import React from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval } from "date-fns";
import { es } from "date-fns/locale";

export default function CalendarioMinutos({ registros, onSelectDate, selectedDate }) {
  const hoy = new Date();
  const inicioMes = startOfMonth(hoy);
  const finMes = endOfMonth(hoy);

  const dias = eachDayOfInterval({ start: inicioMes, end: finMes });

  const getRegistroPorFecha = (fecha) => {
    const f = format(fecha, "yyyy-MM-dd");
    return registros.find((r) => r.fecha === f);
  };

  const getColor = (registro) => {
    if (!registro) return "bg-slate-200 text-slate-600";

    if (registro.minutos_usados === 0) return "bg-green-500 text-white"; // disponible
    if (registro.minutos_usados < registro.minutos) return "bg-yellow-400 text-black"; // parcial
    return "bg-red-500 text-white"; // disfrutado
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-xl font-semibold mb-4">Calendario</h2>

      <div className="grid grid-cols-7 gap-2 text-center font-semibold text-slate-600 mb-2">
        <div>Lun</div>
        <div>Mar</div>
        <div>Mié</div>
        <div>Jue</div>
        <div>Vie</div>
        <div>Sáb</div>
        <div>Dom</div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {dias.map((dia) => {
          const registro = getRegistroPorFecha(dia);
          const color = getColor(registro);

          return (
            <button
              key={dia}
              onClick={() => registro && onSelectDate(dia, registro)}
              className={`h-16 rounded-lg flex flex-col items-center justify-center text-sm transition ${
                registro ? color : "bg-slate-100 text-slate-400"
              } ${
                selectedDate &&
                format(selectedDate, "yyyy-MM-dd") === format(dia, "yyyy-MM-dd")
                  ? "ring-2 ring-blue-600"
                  : ""
              }`}
            >
              <span className="font-bold">{format(dia, "d", { locale: es })}</span>

              {registro && (
                <span className="text-xs mt-1">
                  {registro.minutos - registro.minutos_usados} min
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}