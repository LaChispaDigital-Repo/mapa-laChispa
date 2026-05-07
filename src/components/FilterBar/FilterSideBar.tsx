import React from "react";
import { useMapStore } from "../../store/useMapStore";
import { RegionSelector } from "./RegionSelector";
import { ProvinceSelector } from "./ProvinceSelector";
import { CommuneSelector } from "./CommuneSelector";
import { UnidadVecinalSelector } from "./UnidadVecinalSelector";
import { FiltroJJVV } from "./FiltroJJVV";
import { AddressSearch } from "./AddressSearch";

interface FilterSideBarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export const FilterSideBar: React.FC<FilterSideBarProps> = ({ isCollapsed, onToggle }) => {
  const clearFilters = useMapStore((state) => state.clearFilters);

  if (isCollapsed) {
    return (
      <div 
        className="w-12 h-full cursor-pointer transition-colors duration-300 bg-[#E846A8] hover:bg-[#d43d96] flex justify-center pt-6"
        onClick={onToggle}
        title="Expandir filtros"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-80 h-full bg-white flex flex-col border-r border-gray-200 shadow-xl transition-all">
      {/* Header del Sidebar */}
      <div className="p-5 border-b border-gray-100 flex justify-between items-start">
        <div className="flex-1">
          <h1 className="text-black font-bold text-lg leading-tight uppercase tracking-tight">
            Observatorio de la Chispa
          </h1>
          <p className="text-[12px] text-black-400 mt-1 font-bold">
            Visualizando información Sociodemográfica y Territorial
          </p>
        </div>
        <button onClick={onToggle} className="p-1 text-gray-400 hover:text-black transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Contenedor de Filtros Scrolleable */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* SECCIÓN TERRITORIO */}
        <section>
          <h2 className="text-[11px] font-black text-[#E846A8] uppercase tracking-widest mb-4">
            Territorio
          </h2>
          
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-black-400 uppercase ml-1">Región</label>
              <RegionSelector />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-black-400 uppercase ml-1">Provincia</label>
              <ProvinceSelector />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-black-400 uppercase ml-1">Comuna</label>
              <CommuneSelector />
            </div>
          </div>
        </section>

        {/* LÍNEA DIVISORIA */}
        <hr className="border-gray-100" />

        {/* SECCIÓN SELECCIONAR */}
        <section>
          <h2 className="text-[11px] font-black text-[#E846A8] uppercase tracking-widest mb-4">
            Seleccionar
          </h2>
          
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-black-400 uppercase ml-1">Unidad Vecinal</label>
              <UnidadVecinalSelector />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-black-400 uppercase ml-1">Junta Vecinal</label>
              <FiltroJJVV />
            </div>
          </div>
        </section>

        {/* SECCIÓN BÚSQUEDA */}
        <section className="space-y-1">
          <label className="text-[10px] font-bold text-black-400 uppercase ml-1">Búsqueda por Dirección</label>
          <AddressSearch />
        </section>

        <button 
          onClick={() => clearFilters()()} 
          className="btn w-full bg-[#E846A8] hover:bg-[#d43d96] border-none text-white font-bold uppercase text-[10px] tracking-widest shadow-md transition-all active:scale-95"
        >
          Limpiar selección
        </button>
      </div>

      {/* Footer del Sidebar */}
      <div className="p-5 bg-gray-50 border-t border-gray-100">
        <span className="text-[9px] text-black-400 font-bold tracking-tighter block">
          Actualización mapa de la Chispa  - 22/04/2026
        </span>
      </div>
    </div>
  );
};