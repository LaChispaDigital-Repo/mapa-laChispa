import React, { useState } from "react";
import { FilterSideBar } from "../components/FilterBar/FilterSideBar";
import { MapView } from "../components/Map/MapView";
import { ShowInfo } from "../components/DataDisplay/ShowInfo";

export const Layout: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">
      {/* Columna Izquierda: Filtros y Navegación */}
      <FilterSideBar 
        isCollapsed={isSidebarCollapsed} 
        onToggle={toggleSidebar} 
      />

      {/* Columna Central: Visualización Espacial */}
      <main className="flex-1 relative border-r border-gray-200">
        <MapView />
      </main>

      {/* Columna Derecha: Panel de Datos y Analítica */}
      <aside className="w-96 min-w-[384px] h-full overflow-y-auto bg-white flex flex-col shadow-sm">
        <ShowInfo />
      </aside>
    </div>
  );
};