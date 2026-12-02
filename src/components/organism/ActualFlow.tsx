import { useEffect, useState } from "react";
import { StatCardSkeleton } from "../molecule/StatCardSkeleton";
import StatCard from "../atom/StatCard";
import WaveCard from '../atom/WaveCard';

type FlowData = {
    flow: number | null;
    timestamp: string;
}

export default function ActualFlow() { 
    const [ready, setReady] = useState(
        false
    )

    const [{ l_min, percentage }, setState] = useState({ //Esto facilita para no crear un useState por cada variable.
        l_min: 10,
        percentage: 50
    })

    

    useEffect(() => {
        const socket = new WebSocket("ws://localhost:3000/flow/live");

        socket.onmessage = (e) => {
            const {flow, timestamp} = JSON.parse(e.data) as FlowData;
            console.log(flow, timestamp);

            if(!flow){
                setReady(false);
                console.log("Error al obtener la data");

                return;
            }
        };
    }, [])

    useEffect(() => {
        async function fetchAwait() {
            const response = await fetch("http://localhost:3000/flow/today"); //este endpoint debe ser el del sensor EN VIVO
            const data = await response.json();

            if (data.error) {
                setReady(false);
                console.log("Error al obtener la data");
                return;
            }

            setState({
                l_min: data.l_min,
                percentage: data.percentage
            })

            setReady(true);
        }

        fetchAwait();
    }, [])

    if (!ready) return (<StatCardSkeleton />);

    return (

        <StatCard className="relative">
            <div className="relative z-10 flex flex-col gap-3">
                <span className="material-symbols-outlined text-4xl! text-blue-500">
                    water_pump
                </span>

                <span className="mt-3 text-xl font-bold">Flujo actual</span>
                <span className="text-3xl font-bold">{l_min} L/min</span>
            </div>
            <WaveCard />
        </StatCard>

    );
}