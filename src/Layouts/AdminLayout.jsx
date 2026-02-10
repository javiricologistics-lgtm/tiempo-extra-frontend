import React from "react";

export default function AdminLayout({ current, onNavigate, children }) {
  return (
    <div className="flex h-screen bg-slate-100">
      <aside className="w-64 bg-white border-r shadow-sm p-6 flex flex-col">
        <h2 className="text-xl font-bold mb-8">Panel Admin</h2>

        <nav className="flex flex-col space-y-3">
          <button
            className={`text-left px-3 py-2 rounded-lg ${
              current === "dashboard"
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-200"
            }`}
            onClick={() => onNavigate("dashboard")}
          >
            Dashboard
          </button>

          <button
            className={`text-left px-3 py-2 rounded-lg ${
              current === "solicitudes"
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-200"
            }`}
            onClick={() => onNavigate("solicitudes")}
          >
            Solicitudes
          </button>

          <button
            className={`text-left px-3 py-2 rounded-lg ${
              current === "registros"
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-200"
            }`}
            onClick={() => onNavigate("registros")}
          >
            Registros
          </button>

          <button
            className={`text-left px-3 py-2 rounded-lg ${
              current === "conductores"
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-200"
            }`}
            onClick={() => onNavigate("conductores")}
          >
            Conductores
          </button>
        </nav>

        <div className="mt-auto pt-6">
          <button
            className="w-full bg-red-600 text-white py-2 rounded-lg"
            onClick={() => {
              localStorage.removeItem("user");
              window.location.href = "/";
            }}
          >
            Cerrar sesión
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </div>
  );
}