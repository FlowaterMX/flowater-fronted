import { useEffect, useState } from "react";
import StatCard from "./StatCard";
import { AlertSurface } from './AlertSurface';
import LineChartCardSkeleton from "../molecule/LineChartCardSkeleton";
import allGood from "../../assets/svg/all_good.svg";

export default function Alerts() {

    const [ready, setReady] = useState(false)

    const [alerts, setState] = useState([]);

    useEffect(() => {
        async function fetchAwait() {
            const response = await fetch("http://localhost:3000/alerts/unseen"); //este endpoint debe ser el del sensor EN VIVO
            const data = await response.json();

            if (data.error) {
                setReady(false);
                console.log("Error al obtener la data");
                return;
            }

            setState(data)

            setReady(true);
        }

        const id = setInterval(() => { //este inervalo es cada cuanto llamamos la DATA.
            fetchAwait();
        }, 1000)

        return () => clearInterval(id); //esto se hace para limpiar la memoria
    }, [])

    if (!ready) return (<LineChartCardSkeleton />);

    return (

        <StatCard className="h-fit">
            <div className="flex gap-2 items-center">
                <span className="material-symbols-outlined text-blue-500 text-4xl!">
                    notifications_active
                </span>
                <h2 className="text-xl font-bold">
                    Alertas
                </h2>
            </div>
            <div className="h-70 mt-2 overflow-y-auto bg-gray-40 scrollbar-thumb-blue-500 animate-slide-in rounded-md py-2 px-3">
                {alerts.length > 0 ? (
                    alerts
                        .filter((alert) => !alert.is_read)
                        .map((alert) => (
                            <AlertSurface
                                key={alert.id}
                                id={alert.id}
                                message={alert.message}
                                type="danger"
                            />
                        ))
                ) : (
                    <>
                        <AlertSurface
                            message="Todo está en orden"
                            type="ok"
                        />

                        {/* <img src={allGood} alt="allGood_svg" className="max-w-20 mb-auto" /> */}
                    </>
                )}
            </div>
        </StatCard>

    );
}