import { useEffect, useState } from "react";
import CardSurface from '../atom/CardSurface';
import { StatCardSkeleton } from "../molecule/StatCardSkeleton";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import StatCard from "../atom/StatCard";

export default function TodayConsuption() {


    const [ready, setReady] = useState(
        false
    )

    const [{ l_min, percentage }, setState] = useState({ //Esto facilita para no crear un useState por cada variable.
        l_min: 10,
        percentage: 50
    })


    useEffect(() => {
        async function fetchAwait() {
            const response = await fetch('http://localhost:3000/flow/today')
            const data = await response.json();

            if (data.error) {
                setReady(false);
                console.log("Error");
                return;
            }

            setState({
                l_min: data.l_min,
                percentage: data.percentage
            })

            setReady(true);
        }

        const id = setInterval(() => { //este inervalo es cada cuanto llamamos la DATA.
            fetchAwait();
        }, 5000)

        return () => clearInterval(id); //esto se hace para limpiar la memoria

    }, [])

    console.log(l_min, percentage);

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
                    <span className="text-3xl font-bold">{l_min} L</span>
                    <div className="flex items-center gap-2 text-green-400 text-xl">
                        <FontAwesomeIcon icon={faArrowDown} />
                        <span>{percentage} %</span><p className="text-black"> que ayer</p>
                    </div>
                </div>
            </StatCard>
        </>
    );
}