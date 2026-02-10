import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Home, Calendar, BarChart3, UserCog } from "lucide-react";

export default function AppLayout() {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? "bg-blue-600 text-white"
      : "text-slate-700 hover:bg-slate-200";

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Sidebar */}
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

        <div className="mt-auto pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Tiempo Extra
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}