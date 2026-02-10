import React, { useState } from "react";
import ConductorLayout from "./ConductorLayout";
import Dashboard from "./Dashboard";
import RegistrarMinutos from "./RegistrarMinutos";
import CalendarDashboard from "./CalendarDashboard";

export default function Conductor() {
  const [section, setSection] = useState("dashboard");

  const renderSection = () => {
    switch (section) {
      case "dashboard":
        return <Dashboard />;
      case "registrar":
        return <RegistrarMinutos />;
      case "calendario":
        return <CalendarDashboard />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ConductorLayout current={section} onNavigate={setSection}>
      {renderSection()}
    </ConductorLayout>
  );
}