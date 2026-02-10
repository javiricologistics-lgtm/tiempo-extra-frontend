import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Admin from "./pages/Admin/Admin.jsx";
import Conductor from "./pages/conductor/Conductor.jsx";

import { isLogged, isAdmin, isConductor } from "./utils/auth";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} />

        <Route
          path="/admin"
          element={
            isLogged() && isAdmin()
              ? <Admin />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/conductor"
          element={
            isLogged() && isConductor()
              ? <Conductor />
              : <Navigate to="/login" />
          }
        />

        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </BrowserRouter>
  );
}