
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
} from "chart.js";
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import LineChartCardSkeleton from "../molecule/LineChartCardSkeleton";
import StatCard from "../atom/StatCard";

// Registrar componentes de Chart.js
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);


// Configuración de la gráfica
const options = {
    responsive: true,
    maintainAspectRatio: false,

    interaction: {
        intersect: false,
        mode: "index"
    },

    plugins: {
        legend: {
            display: false
        },

        tooltip: {
            backgroundColor: "#ffffff",
            titleColor: "#64748b",
            bodyColor: "#407BFF",
            borderColor: "#e2e8f0",
            borderWidth: 1,
            padding: 12,
            displayColors: false,

            callbacks: {
                label: (context) => `${context.parsed.y} litros`
            }
        }
    },

    scales: {
        x: {
            grid: {
                display: false
            },

            border: {
                display: false
            },

            ticks: {
                color: "#94a3b8",
                font: {
                    size: 11
                }
            }
        },

        y: {
            beginAtZero: true,

            grid: {
                color: "#f1f5f9",
                drawTicks: false
            },

            border: {
                display: false
            },

            ticks: {
                color: "#94a3b8",
                padding: 10,

                callback: (value) => `${value} L`
            }
        }
    }
};

// Componente
export default function ConsumptionPerHourChart() {
    const [consumption, setConsumption] = useState([]);

    const [ready, setReady] = useState(false);

    const chartData = { /*Definimos la data que vamos a graficar y los labels */
        labels: consumption.map((item) =>
            new Date(item.timestamp).toLocaleTimeString("es-MX", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
                timeZone: "America/Mexico_City"
            })
        ), //obtenemos todos los timestamps, y transformamos a un formato adecuado
        datasets: [
            {
                label: 'Litros consumidos',
                data: consumption.map((item) => item.liters),
                /*Diseño de los data sets */
                borderColor: "#407BFF",
                backgroundColor: (context) => {
                    const chart = context.chart;
                    const { ctx, chartArea } = chart;

                    if (!chartArea) return null;

                    const gradient = ctx.createLinearGradient(
                        0,
                        chartArea.top,
                        0,
                        chartArea.bottom
                    );

                    gradient.addColorStop(0, "rgba(64, 123, 255, 0.25)");
                    gradient.addColorStop(1, "rgba(64, 123, 255, 0)");

                    return gradient;
                },

                borderWidth: 3,
                fill: true,
                tension: 0.4,

                pointRadius: 4,
                pointHoverRadius: 7,
                pointBackgroundColor: "#407BFF",
                pointBorderColor: "#ffffff",
                pointBorderWidth: 2
            }

        ]
    };

    useEffect(() => {
        async function fetchAwait() {
            const now = new Date();

            const from = new Date(now); //creamos una nueva fecha A PARTIR DE AHORA
            // ejemplo, si son las 3:46, crea la fecha y hora con esos datos
            from.setHours(0, 0, 0, 0); //pero aquí le modificamos para que ÚNICAMENTE DEJE EL DÍA, pero restablezca las horas (Desde las 00:00 horas)

            const to = new Date(now); //igual aquí, creamos una copia de la hora actual, 3:46, pero en esta ocasión
            to.setMinutes(0, 0, 0); //mantenemos la hora 3:00 p.m., pero reseteamos los minutos para que sea "cerrado", en lugar de 3:46, solo 3:00

            const params = new URLSearchParams({
                from: from.toISOString(),
                to: to.toISOString()
            });

            const response = await fetch(`http://localhost:3000/consumption/per/hour?${params}`);
            const data = await response.json();

            if (data.error) {
                setReady(false);
                console.log("Error de data"); //poner alerta de error
                return;
            }

            setConsumption(data);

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
                    bar_chart
                </span>
                <h2 className="text-xl font-bold">
                    Consumo
                </h2>

                <p className="text-sm text-gray-500 ml-auto">
                    Diario
                </p>
            </div>
            <div className="h-70 mt-5">
                <Line data={chartData} options={options} />
            </div>
        </StatCard>
    );
}
