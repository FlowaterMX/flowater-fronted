import TodayConsuption from "../components/organism/TodayComsuption";
import ActualFlow from '../components/organism/ActualFlow';
import ConsumptionPerHourChart from "../components/organism/ConsumptionPerHourChart";
import ConsumptionPerMothChart from '../components/organism/ConsumptionPerMoth';
import ConsumptionPerWeekChart from "../components/organism/ConsumptionPerWeek";
import FlowPerHourChart from '../components/organism/FlowPerHour';
import TodayFlow from "../components/organism/TodayFlow";
import PipelineStateCard from "../components/organism/PipelineStateCard";
import AlertNotification from '../components/atom/Alerts';

/* Hook que espera TODAS las peticiones antes de marcar listo */

export default function Graph() {
    return (
        <div className="space-y-6">
            {/* Fila 1: tarjetas de resumen */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 ">
                <ActualFlow></ActualFlow>
                <TodayConsuption></TodayConsuption>
                <PipelineStateCard />
                <TodayFlow />
            </div>

            {/* Fila 2: tiempo real + alertas */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <FlowPerHourChart />
                </div>

                {/* <AlertasCard data={data.alertas} /> */}
                <AlertNotification />

            </div>

            {/* Fila 3: consumo por hora, semanal y mensual */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {/* <ConsumoPorHoraChart data={data.consumoPorHora} /> */}
                <ConsumptionPerHourChart />
                {/* <ConsumoSemanalChart data={data.consumoSemanal} /> */}
                <ConsumptionPerWeekChart />
                {/* <ConsumoMensualChart data={data.consumoMensual} /> */}
                <ConsumptionPerMothChart />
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