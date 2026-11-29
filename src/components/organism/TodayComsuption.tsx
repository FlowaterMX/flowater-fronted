import { useEffect, useState } from "react";
import { StatCardSkeleton } from "../molecule/StatCardSkeleton";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import StatCard from "../atom/StatCard";

export default function TodayConsuption() {


    const [ready, setReady] = useState(
        false
    )

    const [{ liters, percentage }, setState] = useState({ //Esto facilita para no crear un useState por cada variable.
        liters: 10,
        percentage: 50
    })


    useEffect(() => {
        async function fetchAwait() {
            const response = await fetch('http://localhost:3000/consumption/today');
            const data = await response.json();

            if (data.error) {
                setReady(false);
                console.log("Error");
                return;
            }

            setState({
                liters: data.liters,
                percentage: data.percentage
            })

            setReady(true);
        }

        fetchAwait();
    }, [])

    if (!ready) return (<StatCardSkeleton />);

    return (
        <>
            <StatCard>
                <div className="flex flex-col gap-3 relative">

                    <span className="material-symbols-outlined absolute bottom-0 right-2 text-6xl! text-blue-500">
                        water_drop
                    </span>

                    <span className="material-symbols-rounded text-4xl! text-blue-500">
                        calendar_today
                    </span>
                    <span className="mt-3 text-xl font-bold">Consumo de hoy</span>
                    <span className="text-3xl font-bold">{liters} L</span>
                    <div className="flex items-center gap-2 text-green-400 text-xl">
                        <FontAwesomeIcon icon={faArrowDown} />
                        <span>{percentage} %</span><p className="text-black"> que ayer</p>
                    </div>
                </div>
            </StatCard>
        </>
    );
}