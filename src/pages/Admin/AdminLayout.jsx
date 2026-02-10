import React from "react";

export default function AdminLayout({ current, onNavigate, children }) {
  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const solicitudes = JSON.parse(localStorage.getItem("solicitudes")) || [];
  const pendientes = solicitudes.filter(s => s.estado === "pendiente").length;

  return (
    <div className="flex h-screen bg-slate-100">
      <aside className="w-64 bg-white shadow-lg p-4 flex flex-col gap-3">

        <h2 className="text-xl font-bold mb-2">Panel Administrador</h2>

        <button
          className={`text-left px-3 py-2 rounded-lg ${
            current === "dashboard" ? "bg-blue-600 text-white" : "hover:bg-slate-200"
          }`}
          onClick={() => onNavigate("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={`relative text-left px-3 py-2 rounded-lg ${
            current === "solicitudes" ? "bg-blue-600 text-white" : "hover:bg-slate-200"
          }`}
          onClick={() => onNavigate("solicitudes")}
        >
          Solicitudes
          {pendientes > 0 && (
            <span className="absolute right-2 top-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full">
              {pendientes}
            </span>
          )}
        </button>

        <button
          className={`text-left px-3 py-2 rounded-lg ${
            current === "calendario" ? "bg-blue-600 text-white" : "hover:bg-slate-200"
          }`}
          onClick={() => onNavigate("calendario")}
        >
          Calendario por conductor
        </button>

        <button
          className={`text-left px-3 py-2 rounded-lg ${
            current === "registros" ? "bg-blue-600 text-white" : "hover:bg-slate-200"
          }`}
          onClick={() => onNavigate("registros")}
        >
          Registros
        </button>

        <button
          className={`text-left px-3 py-2 rounded-lg ${
            current === "conductores" ? "bg-blue-600 text-white" : "hover:bg-slate-200"
          }`}
          onClick={() => onNavigate("conductores")}
        >
          Conductores
        </button>

        <button
          className={`text-left px-3 py-2 rounded-lg ${
            current === "usuarios" ? "bg-blue-600 text-white" : "hover:bg-slate-200"
          }`}
          onClick={() => onNavigate("usuarios")}
        >
          Gestión de usuarios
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