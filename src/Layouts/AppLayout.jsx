import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Home, UserCog } from "lucide-react";

export default function AppLayout() {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? "bg-blue-600 text-white"
      : "text-slate-700 hover:bg-slate-200";

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex bg-slate-100">
      <aside className="w-64 bg-white border-r shadow-sm p-4 flex flex-col">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Tiempo Extra</h1>

        <nav className="flex flex-col gap-2">
          <Link
            to="/"
            className={`flex items-center gap-3 p-3 rounded-lg transition ${isActive("/")}`}
          >
            <Home className="h-5 w-5" />
            Inicio
          </Link>

          <Link
            to="/admin"
            className={`flex items-center gap-3 p-3 rounded-lg transition ${isActive("/admin")}`}
          >
            <UserCog className="h-5 w-5" />
            Administración
          </Link>
        </nav>

        <button
          onClick={logout}
          className="mt-auto bg-red-600 text-white py-2 rounded-lg"
        >
          Cerrar sesión
        </button>
      </aside>

      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}