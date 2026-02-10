import React from "react";

export default function ConductorLayout({ current, onNavigate, children }) {
  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen bg-slate-100">
      <aside className="w-64 bg-white shadow-lg p-4 flex flex-col gap-3">

        <h2 className="text-xl font-bold mb-2">Panel Conductor</h2>

        <button
          className={`text-left px-3 py-2 rounded-lg ${
            current === "dashboard" ? "bg-blue-600 text-white" : "hover:bg-slate-200"
          }`}
          onClick={() => onNavigate("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={`text-left px-3 py-2 rounded-lg ${
            current === "registrar" ? "bg-blue-600 text-white" : "hover:bg-slate-200"
          }`}
          onClick={() => onNavigate("registrar")}
        >
          Registrar minutos
        </button>

        <button
          className={`text-left px-3 py-2 rounded-lg ${
            current === "calendario" ? "bg-blue-600 text-white" : "hover:bg-slate-200"
          }`}
          onClick={() => onNavigate("calendario")}
        >
          Calendario
        </button>

        <button
          onClick={logout}
          className="mt-auto px-3 py-2 bg-red-500 text-white rounded"
        >
          Cerrar sesión
        </button>

      </aside>

      <main className="flex-1 p-6 overflow-auto">{children}</main>
    </div>
  );
}