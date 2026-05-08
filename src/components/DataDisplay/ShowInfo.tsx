import { useMapStore } from "../../store/useMapStore";
import { CustomPieChart } from "./Charts/CustomPieChart";
import { CustomBarChart } from "./Charts/CustomBarChart";
import { Loader } from "../common/Loader";
import {ExcelExportButton} from "../DataDisplay/ExcelExportButton"

export const ShowInfo = () => {
  const clearFilters = useMapStore((state) => state.clearFilters);
  const loading = useMapStore((state) => state.loading);
  const demographicData = useMapStore((state) => state.demographicData);
  const pieData = useMapStore((state) => state.pieData);
  const barData = useMapStore((state) => state.barData);
  const totalPeople = useMapStore((state) => state.demographicData?.tot_personas || null);
  const selectedUnidadVecinal = useMapStore((state) => state.selectedUnidadVecinal);
  const selectedCommune = useMapStore((state) => state.selectedCommune);

  if (!selectedCommune)
    return (
      <div className="flex flex-col items-center justify-center h-full p-10 text-center text-gray-700">
        <h1 className="text-2xl font-semibold">Seleccione una comuna para ver la información demográfica</h1>
      </div>
    );

  if (!demographicData || !totalPeople) {
    clearFilters();
    return (
      <div className="flex flex-col items-center justify-center h-full p-10 text-center text-gray-700">
        <h1 className="text-2xl font-semibold">Actualmente no existen datos para la selección</h1>
      </div>
    );
  }

  const isUV = !!selectedUnidadVecinal;
  const title = isUV
    ? `Información de Unidad Vecinal: ${selectedUnidadVecinal?.nombre}`
    : `Información sobre la comuna de: ${selectedCommune?.nombre_comuna}`;

  if (loading) {
    return <Loader center />;
  }
  return (
    <div className="flex flex-col h-full">
      <h1 className="text-black text-center text-1xl lg:py-1 sm:py-1 sm:my-1">{title}</h1>
      <div className="grid not-[]:w-full px-5 gap-5">
        <div className="grid grid-cols-1">
          <div className="flex flex-col gap-2 justify-center items-center">
            <strong className="text-1xl font-semibold text-gray-700 text-center">Total de personas</strong>
            <h1 className="text-2xl font-bold text-blue-600">{totalPeople}</h1>
          </div>
          <div className="">
            <CustomPieChart data={pieData} />
          </div>
        </div>
        <div className="">
          <CustomBarChart data={barData} />
        </div>
      </div>


      <div className="border-t border-gray-100 bg-gray-50 p-6 mt-4 space-y-4">
        <div className="w-full">
          <ExcelExportButton 
            data={demographicData} 
            buttonLabel="Exportar datos a excel"
            disabled={true} 
          />
        </div>

        <div className="text-center space-y-1">
          <div className="text-[10px] text-black-500 font-medium">
            Fuente: 
            <a 
              href="https://www.ine.gob.cl/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="ml-1 text-blue-500 hover:underline"
            >
              INE
            </a>
            <span className="mx-2">|</span>
            <span>Fecha de actualización: 15 de junio 2018</span>
          </div>
        </div>
      </div>
      

    </div>

  );
};
