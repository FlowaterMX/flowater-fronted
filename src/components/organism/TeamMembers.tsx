import { useState } from "react";
import diego from "../../assets/img/teamMember_Diego.jpeg"

const members = [
    {
        id: 1,
        name: "Diego Del Valle",
        role: "Front-end UI/UX",
        img: diego,
        bio: "Desarrollo y diseño del front-end de Flowater",
        skills: ["Liderazgo", "UI/UX", "Front-end"],
        linkedin: "#",
        email: "A01425701@tec.mx",
    },
    {
        id: 2,
        name: "Luis Cervantes",
        role: "Back-end",
        img: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=2531&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        bio: "Desarrollo y gestión del back-end de Flowater.",
        skills: ["Back-end", "Bases de Datos", "End points"],
        linkedin: "#",
        email: "correo@ejemplo.com",
    },
    {
        id: 3,
        name: "Ulises Cruz",
        role: "Desarrollador IoT",
        img: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=2531&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        bio: "Encargado IoT, sensores y circuitos.",
        skills: ["IoT", "Circuitos", "Sensores"],
        linkedin: "#",
        email: "correo@ejemplo.com",
    },
];

export default function TeamCards() {
    const [selectedId, setSelectedId] = useState(null);
    const selected = members.find((m) => m.id === selectedId);

    return (
        <section>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {members.map((m) => {
                    const active = m.id === selectedId;
                    return (
                        <button
                            key={m.id}
                            type="button"
                            onClick={() => setSelectedId(active ? null : m.id)}
                            aria-pressed={active}
                            className={`group overflow-hidden rounded-xl border bg-white text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${active
                                ? "border-sky-500 shadow-md"
                                : "border-slate-200 hover:border-sky-300 hover:shadow-sm"
                                }`}
                        >
                            <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100">
                                <img
                                    src={m.img}
                                    alt={m.name}
                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                                />
                            </div>
                            <div className="border-t border-slate-100 p-4">
                                <h3 className="text-sm font-semibold text-slate-900">{m.name}</h3>
                                <p className="mt-0.5 text-xs text-sky-700">{m.role}</p>
                            </div>
                        </button>
                    );
                })}
            </div>

            <div className="mt-4 min-h-[150px]">
                {selected ? (
                    <article
                        key={selected.id}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                    >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                            <h4 className="text-base font-semibold text-slate-900">
                                {selected.name}
                            </h4>
                            <span className="text-sm text-sky-700">{selected.role}</span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                            {selected.bio}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {selected.skills.map((s) => (
                                <span
                                    key={s}
                                    className="rounded-md border border-sky-100 bg-white px-2.5 py-1 text-xs font-medium text-sky-800"
                                >
                                    {s}
                                </span>
                            ))}
                        </div>

                        <div className="mt-4 flex gap-4 border-t border-slate-200 pt-4 text-sm">
                            <a
                                href={selected.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className="font-medium text-sky-700 hover:underline"
                            >
                                LinkedIn
                            </a>
                            <a
                                href={`mailto:${selected.email}`}
                                className="font-medium text-sky-700 hover:underline"
                            >
                                Correo
                            </a>
                        </div>
                    </article>
                ) : (
                    <p className="pt-6 text-center text-sm text-slate-400">
                        Selecciona un perfil para ver más información.
                    </p>
                )}
            </div>
        </section>
    );
}