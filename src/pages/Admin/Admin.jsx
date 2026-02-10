import React, { useState } from "react";
import AdminDashboard from "./AdminDashboard";
import GestionUsuarios from "./GestionUsuarios";

export default function Admin() {
  const [vista, setVista] = useState("dashboard");

  const cerrarSesion = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* ======== MENÚ LATERAL ======== */}
      <aside className="w-64 bg-white shadow-lg p-6 flex flex-col gap-6">

        <h1 className="text-2xl font-bold text-blue-600">Panel Admin</h1>

        <button
          onClick={() => setVista("dashboard")}
          className={`flex items-center gap-3 px-4 py-2 rounded text-left ${
            vista === "dashboard"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          📊 <span>Dashboard</span>
        </button>

        <button
          onClick={() => setVista("usuarios")}
          className={`flex items-center gap-3 px-4 py-2 rounded text-left ${
            vista === "usuarios"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          👥 <span>Gestión de usuarios</span>
        </button>

        <button
          onClick={cerrarSesion}
          className="flex items-center gap-3 px-4 py-2 rounded bg-red-600 text-white mt-auto"
        >
          🚪 <span>Cerrar sesión</span>
        </button>

      </aside>

      {/* ======== CONTENIDO ======== */}
      <main className="flex-1 p-6 overflow-y-auto">
        {vista === "dashboard" && <AdminDashboard />}
        {vista === "usuarios" && <GestionUsuarios />}
      </main>

    </div>
  );
}