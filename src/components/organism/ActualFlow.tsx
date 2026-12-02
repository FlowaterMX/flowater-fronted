import { useEffect, useState } from "react";
import { StatCardSkeleton } from "../molecule/StatCardSkeleton";
import StatCard from "../atom/StatCard";
import WaveCard from '../atom/WaveCard';

type FlowData = {
    flow: number | null;
    timestamp: string;
}

export default function ActualFlow() { 
    const [ready, setReady] = useState(false);
    const [lMin, setLMin] = useState(0);

    

    useEffect(() => {
        const socket = new WebSocket("ws://localhost:3000/flow/live");

        socket.onmessage = (e) => {
            const {flow} = JSON.parse(e.data) as FlowData;

            if(!flow){
                setReady(false);
                console.log("Error al obtener la data");

                return;
            }

            setLMin(flow);
            setReady(true);
        };
    }, [])

    

    if (!ready) return (<StatCardSkeleton />);

    return (

        <StatCard className="relative">
            <div className="relative z-10 flex flex-col gap-3">
                <span className="material-symbols-outlined text-4xl! text-blue-500">
                    water_pump
                </span>

                <span className="mt-3 text-xl font-bold">Flujo actual</span>
                <span className="text-3xl font-bold">{lMin} L/min</span>
            </div>
            <WaveCard />
        </StatCard>

    );
}