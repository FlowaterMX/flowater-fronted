import type { ReactNode } from "react";

/* ---------- Primitivas ---------- */

function Bone({ className = "" }: { className?: string }) {
    return <div className={`animate-pulse rounded-md bg-gray-200 ${className}`} />;
}

function Card({ className = "", children }: { className?: string; children: ReactNode }) {
    return (
        <div className={`rounded-xl border border-gray-200 bg-white p-5 ${className}`}>
            {children}
        </div>
    );
}

/* Título con ícono + selector (ej. "Última hora", "7 días") */
function ChartHeader({ withSelect = true }: { withSelect?: boolean }) {
    return (
        <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <Bone className="h-6 w-6" />
                <Bone className="h-5 w-40" />
            </div>
            {withSelect && <Bone className="h-7 w-24 rounded-full" />}
        </div>
    );
}


/* ---------- Gráfica de líneas grande (tiempo real) ---------- */

function RealTimeChartSkeleton() {
    return (
        <Card className="lg:col-span-2">
            <ChartHeader />
            <div className="flex h-64 gap-4">
                <div className="flex flex-col justify-between py-1">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <Bone key={i} className="h-3 w-6" />
                    ))}
                </div>
                <Bone className="h-full flex-1 rounded-lg" />
            </div>
            <div className="mt-3 flex justify-between pl-10">
                {Array.from({ length: 7 }).map((_, i) => (
                    <Bone key={i} className="h-3 w-9" />
                ))}
            </div>
        </Card>
    );
}

/* ---------- Alertas ---------- */

function AlertsSkeleton() {
    return (
        <Card>
            <div className="mb-5 flex items-center gap-3">
                <Bone className="h-6 w-6" />
                <Bone className="h-5 w-24" />
            </div>
            <Bone className="mb-4 h-32 w-full rounded-xl" />
            <Bone className="h-20 w-full rounded-xl" />
        </Card>
    );
}

/* ---------- Gráficas de barras (hora / mensual) ---------- */

const HOURLY_BARS = [20, 25, 18, 22, 35, 70, 40, 95, 55, 30, 60, 45, 80, 35, 15, 40, 38, 65, 85];
const MONTHLY_BARS = [80, 75, 90, 72, 68, 70];

function BarChartSkeleton({ bars }: { bars: number[] }) {
    return (
        <Card>
            <ChartHeader />
            <div className="flex h-44 items-end gap-2">
                {bars.map((h, i) => (
                    <div
                        key={i}
                        style={{ height: `${h}%` }}
                        className="flex-1 animate-pulse rounded-t-md bg-gray-200"
                    />
                ))}
            </div>
            <div className="mt-3 flex justify-between">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Bone key={i} className="h-3 w-8" />
                ))}
            </div>
        </Card>
    );
}

/* ---------- Gráfica de línea pequeña (semanal) ---------- */

function LineChartSkeleton() {
    return (
        <Card>
            <ChartHeader />
            <Bone className="h-44 w-full rounded-lg" />
            <div className="mt-3 flex justify-between">
                {Array.from({ length: 7 }).map((_, i) => (
                    <Bone key={i} className="h-3 w-6" />
                ))}
            </div>
        </Card>
    );
}

/* ---------- Historial de eventos (tabla) ---------- */

function HistorySkeleton() {
    return (
        <Card className="lg:col-span-2">
            <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Bone className="h-6 w-6" />
                    <Bone className="h-5 w-44" />
                </div>
                <Bone className="h-5 w-24" />
            </div>

            <div className="mb-3 grid grid-cols-5 gap-4 rounded-lg bg-gray-50 p-3">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Bone key={i} className="h-4 w-20" />
                ))}
            </div>

            {Array.from({ length: 4 }).map((_, row) => (
                <div key={row} className="grid grid-cols-5 gap-4 border-t border-gray-100 p-3">
                    {Array.from({ length: 5 }).map((_, col) => (
                        <Bone key={col} className="h-4 w-full max-w-[110px]" />
                    ))}
                </div>
            ))}
        </Card>
    );
}

/* ---------- Consejo ---------- */

function TipSkeleton() {
    return (
        <Card>
            <div className="flex items-start gap-3">
                <Bone className="h-8 w-8 shrink-0" />
                <div className="flex-1 space-y-3">
                    <Bone className="h-4 w-24" />
                    <Bone className="h-4 w-full" />
                    <Bone className="h-4 w-3/4" />
                </div>
            </div>
        </Card>
    );
}

/* ---------- Skeleton completo ---------- */

export default function GraphSkeleton() {
    return (
        <div
            className="space-y-6"
            role="status"
            aria-busy="true"
            aria-label="Cargando información del dashboard"
        >
            {/* Fila 1: tarjetas de resumen */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            </div>

            {/* Fila 2: tiempo real + alertas */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <RealTimeChartSkeleton />
                <AlertsSkeleton />
            </div>

            {/* Fila 3: consumo por hora, semanal y mensual */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                <BarChartSkeleton bars={HOURLY_BARS} />
                <LineChartSkeleton />
                <BarChartSkeleton bars={MONTHLY_BARS} />
            </div>

            {/* Fila 4: historial + consejo */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <HistorySkeleton />
                <TipSkeleton />
            </div>

            <span className="sr-only">Cargando...</span>
        </div>
    );
}