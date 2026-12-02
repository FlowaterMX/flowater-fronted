
const FLOWATER_COLOR = "#09304a";
const ODS_COLOR = "#26BDE2";

const acciones = [
    {
        number: "01",
        title: "Monitorear",
        description: "Consumo en tiempo real.",
    },
    {
        number: "02",
        title: "Detectar",
        description: "Fugas y consumos anormales.",
    },
    {
        number: "03",
        title: "Optimizar",
        description: "Uso responsable del agua.",
    },
];

export default function ODS6() {
    return (
        <section className="space-y-7 pb-2">

            {/* Encabezado */}
            <div
                className="relative overflow-hidden rounded-xl p-6 text-white sm:p-8"
                style={{ backgroundColor: FLOWATER_COLOR }}
            >
                <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
                <div className="absolute -right-2 -top-10 h-44 w-44 rounded-full border border-white/10" />

                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                    <div className="flex h-28 w-28 shrink-0 flex-col justify-between border-l-4 pl-4"
                        style={{ borderColor: ODS_COLOR }}>
                        <span className="text-7xl font-black leading-none">
                            6
                        </span>
                        <span className="text-[10px] font-bold uppercase leading-tight tracking-wider text-white/80">
                            Agua limpia y
                            <br />
                            saneamiento
                        </span>
                    </div>

                    <div className="max-w-lg">
                        <span
                            className="text-[10px] font-bold uppercase tracking-[0.2em]"
                            style={{ color: ODS_COLOR }}
                        >
                            Objetivo de Desarrollo Sostenible
                        </span>

                        <h3 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
                            Nuestro compromiso con el agua.
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-white/75">
                            En Flowater desarrollamos soluciones tecnológicas
                            que promueven el consumo responsable del agua y
                            contribuyen a reducir su desperdicio.
                        </p>
                    </div>
                </div>
            </div>


            {/* Contribución */}
            <div>
                <div className="mb-4 flex items-center gap-3">
                    <span
                        className="h-5 w-1 rounded-full"
                        style={{ backgroundColor: ODS_COLOR }}
                    />
                    <h4 className="text-sm font-bold text-[#09304a] dark:text-white">
                        ¿Cómo contribuye Flowater?
                    </h4>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {acciones.map((accion) => (
                        <div key={accion.number} className="flex gap-3">
                            <span
                                className="text-xs font-bold"
                                style={{ color: ODS_COLOR }}
                            >
                                {accion.number}
                            </span>

                            <div>
                                <h5 className="text-sm font-bold text-[#09304a] dark:text-white">
                                    {accion.title}
                                </h5>
                                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                    {accion.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Cierre */}
            <div className="border-t border-slate-200 pt-4 dark:border-slate-700">
                <p className="text-center text-sm font-semibold text-[#09304a] dark:text-white">
                    Cada litro cuenta. El futuro del agua también depende de nosotros.
                </p>

                <p className="mt-2 text-center text-[10px] text-slate-400">
                    Naciones Unidas · Agenda 2030
                </p>
            </div>
        </section>
    );
}
