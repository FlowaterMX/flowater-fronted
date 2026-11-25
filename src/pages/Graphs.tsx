import { useEffect, useState } from "react";
import GraphSkeleton from "../components/organism/SkeletonGraph"; // ajusta la ruta si es necesario
import TodayConsuption from "../components/organism/TodayComsuption";

/* Ajusta estos tipos a lo que realmente devuelve tu API */
interface GraphData {
    flujoActual: unknown;
    consumoHoy: unknown;
    estadoTuberia: unknown;
    flujoTiempoReal: unknown[];
    alertas: unknown[];
    consumoPorHora: unknown[];
    consumoSemanal: unknown[];
    consumoMensual: unknown[];
    historial: unknown[];
}

/* Hook que espera TODAS las peticiones antes de marcar listo */

export default function Graph() {
    return (
        <div className="space-y-6">
            {/* Fila 1: tarjetas de resumen */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 ">
                <TodayConsuption></TodayConsuption>
                {/* <ConsumoHoyCard data={data.consumoHoy} /> */}
                {/* <EstadoTuberiaCard data={data.estadoTuberia} /> */}
            </div>

            {/* Fila 2: tiempo real + alertas */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    {/* <FlujoTiempoRealChart data={data.flujoTiempoReal} /> */}
                </div>
                {/* <AlertasCard data={data.alertas} /> */}
            </div>

            {/* Fila 3: consumo por hora, semanal y mensual */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {/* <ConsumoPorHoraChart data={data.consumoPorHora} /> */}
                {/* <ConsumoSemanalChart data={data.consumoSemanal} /> */}
                {/* <ConsumoMensualChart data={data.consumoMensual} /> */}
            </div>

            {/* Fila 4: historial + consejo */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    {/* <HistorialTable data={data.historial} /> */}
                </div>
                {/* <ConsejoCard /> */}
            </div>
        </div>
    );
}

//  export default function Graph() {
//      const { data, isLoading, error } = useGraphData();

//      const FORZAR_SKELETON = true;  ← cámbialo a false cuando quieras ver lo real

//      if (FORZAR_SKELETON) {
//          return <GraphSkeleton />;
//      }

//      if (error) {
//          return (
//              <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
//                  No se pudo cargar la información: {error}
//             </div>
//         );
//     }

//     if (isLoading || !data) {
//         return <GraphSkeleton />;
//     }

//     return (
//         <>
//         </>
//     )
//}